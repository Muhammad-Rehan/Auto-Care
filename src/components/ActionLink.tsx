"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { track, type ConversionEvent } from "@/lib/analytics";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  event: ConversionEvent;
  label?: string;
  ariaLabel?: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Single anchor used for every conversion action (WhatsApp, phone, directions).
 * Keeps tracking consistent and centralises external-link safety attributes.
 */
export default function ActionLink({
  href,
  children,
  className,
  event,
  label,
  ariaLabel,
  external = true,
  onClick,
}: ActionLinkProps) {
  const handleClick: MouseEventHandler<HTMLAnchorElement> = (mouseEvent) => {
    track(event, { label });
    onClick?.(mouseEvent);
  };

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={className}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}
