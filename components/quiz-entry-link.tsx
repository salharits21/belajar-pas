"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type QuizEntryLinkProps = Omit<ComponentProps<typeof Link>, "href">;

// Next keeps recently visited routes alive in a hidden state (React Activity),
// so entering the quiz reloads the document to always start with empty answers.
export function QuizEntryLink({
  children,
  onClick,
  ...props
}: QuizEntryLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/kuis");
  }

  return (
    <Link href="/kuis" {...props} onClick={handleClick}>
      {children}
    </Link>
  );
}
