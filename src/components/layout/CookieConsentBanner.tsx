"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "pulsetrack_cookie_consent_v1";
const CONSENT_EVENT = "pulsetrack-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

// Keep hidden during SSR so HTML matches before hydration
function getServerSnapshot(): boolean {
  return false;
}

export default function CookieConsentBanner() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleChoice = (value: "accepted" | "essential" | "dismissed") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-blue-500/30 bg-black/95 p-4 text-gray-200 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
            <Cookie className="h-4 w-4" />
          </div>
          <p className="text-xs leading-5 text-gray-300 sm:text-sm sm:leading-6">
            We use essential cookies to keep PulseTrack running smoothly (such
            as sign-in sessions) and may use cookies for analytics or
            advertising. Read our{" "}
            <Link
              href="/cookie-policy"
              className="font-medium text-cyan-400 hover:underline"
            >
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-cyan-400 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="rounded-xl border border-blue-500/30 bg-white/5 px-4 py-2 text-xs font-medium text-gray-200 transition hover:bg-white/10"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="rounded-xl bg-linear-to-r from-blue-600 to-green-500 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => handleChoice("dismissed")}
            aria-label="Close cookie notice"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}