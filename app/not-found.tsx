import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-32">
      <div className="container-x">
        <p className="eyebrow mb-6">404</p>
        <h1 className="h1 text-white">This page <em className="accent">isn&apos;t here.</em></h1>
        <div className="mt-10">
          <Button href="/">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
