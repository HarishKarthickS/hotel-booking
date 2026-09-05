"use client";

import { ErrorState } from "@/ui/ErrorState";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="px-5 sm:px-10 py-16">
      <ErrorState
        title="The press jammed."
        body="Something in this copy failed to print. Try the date line again, or reset the page."
      />
      <button
        type="button"
        onClick={reset}
        className="mt-6 h-11 px-5 border border-ink font-[family-name:var(--font-kicker)] text-xs tracking-[0.28em] uppercase"
      >
        Reset the page
      </button>
    </div>
  );
}
