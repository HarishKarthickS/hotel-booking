"use client";

import { ErrorState } from "@/ui/ErrorState";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="px-5 sm:px-8 py-16">
      <ErrorState
        title="The printer jammed."
        body="This timetable page failed to list. Try the fare table again, or reset."
      />
      <button
        type="button"
        onClick={reset}
        className="mt-6 h-11 px-5 border-2 border-navy text-[11px] tracking-[0.24em] uppercase hover:bg-navy hover:text-seat"
      >
        Reset page
      </button>
    </div>
  );
}
