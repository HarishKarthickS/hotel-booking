"use client";

import { ErrorState } from "@/ui/ErrorState";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
      <ErrorState
        title="This page failed to load."
        body="Try searching again, or reset the page."
      />
      <button
        type="button"
        onClick={reset}
        className="mt-6 h-11 px-5 rounded-md bg-blue-action text-white text-sm font-bold hover:bg-blue-hover"
      >
        Reset page
      </button>
    </div>
  );
}
