import { NextResponse } from "next/server";
import { z } from "zod";
import { services } from "@/lib/site";

const allowedServices = [...services.map((s) => s.title), "Not sure yet"];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  phone: z
    .string()
    .trim()
    .refine((v) => /^\+?[\d\s()-]{8,18}$/.test(v), "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Please enter a valid email address."),
  service: z.string().refine((v) => allowedServices.includes(v), "Please choose a service."),
  message: z.string().trim().min(10, "Please add a little more detail to your message.").max(2000),
  website: z.string().optional(), // honeypot
  elapsed: z.number().optional(),
});

// Very small per-instance rate limit: 5 submissions / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid form data." }, { status: 400 });
  }
  const data = parsed.data;

  // Spam: honeypot filled or submitted inhumanly fast → pretend success, send nothing.
  if (data.website || (data.elapsed !== undefined && data.elapsed < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[contact] RESEND_API_KEY not set — enquiry not delivered:", data.name, data.service);
    return NextResponse.json(
      { error: "Our online form isn't connected yet, sorry." },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO || "anjeeraarts86@gmail.com";
  const from = process.env.CONTACT_FROM || "Anjeera Arts Website <onboarding@resend.dev>";
  
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email || undefined,
      subject: `New enquiry: ${data.service} — ${data.name}`,
      html: `
        <h2 style="font-family:sans-serif">New website enquiry</h2>
        <p style="font-family:sans-serif"><b>Name:</b> ${esc(data.name)}<br/>
        <b>Phone:</b> ${esc(data.phone)}<br/>
        <b>Email:</b> ${esc(data.email || "Not given")}<br/>
        <b>Service:</b> ${esc(data.service)}</p>
        <p style="font-family:sans-serif;white-space:pre-wrap">${esc(data.message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "We couldn't send your message just now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
