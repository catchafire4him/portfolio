"use client";

import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { captureEvent } from "@/lib/analytics";

type TrackedCtaLinkProps = Omit<LinkProps, "href"> & {
  href: string;
  label: string;
  location?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

export function TrackedCtaLink({
  href,
  label,
  location,
  className,
  children,
  onClick,
  ...rest
}: TrackedCtaLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => {
        captureEvent("cta_click", {
          label,
          destination: href,
          ...(location ? { location } : {}),
        });
        onClick?.();
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}

type TrackedPhoneLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  location: string;
};

export function TrackedPhoneLink({ location, onClick, children, ...rest }: TrackedPhoneLinkProps) {
  return (
    <a
      onClick={(event) => {
        captureEvent("phone_click", { location });
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
