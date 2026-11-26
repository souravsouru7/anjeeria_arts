"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny store coordinating the Home opener with the 3D hero.
 * The opener plays only when the very first document load is "/".
 * Client navigation back to Home finds `opened` already true and skips it.
 */
export type ReadyStep = "fonts" | "chunk" | "frame";

type State = {
  opened: boolean;
  ready: Record<ReadyStep, boolean>;
};

const bootPath = typeof window !== "undefined" ? window.location.pathname : null;

let state: State = {
  opened: bootPath !== "/",
  ready: { fonts: false, chunk: false, frame: false },
};

const serverState: State = {
  opened: false,
  ready: { fonts: false, chunk: false, frame: false },
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function markReady(step: ReadyStep) {
  if (state.ready[step]) return;
  state = { ...state, ready: { ...state.ready, [step]: true } };
  emit();
}

export function openIntro() {
  if (state.opened) return;
  state = { ...state, opened: true };
  emit();
}

export function getIntro() {
  return state;
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useIntro() {
  return useSyncExternalStore(subscribe, getIntro, () => serverState);
}

export function subscribeIntro(l: () => void) {
  return subscribe(l);
}
