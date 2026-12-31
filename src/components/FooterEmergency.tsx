"use client";

import type { ReactNode } from "react";

import { usePathname } from "next/navigation";

export function FooterEmergency({
  children,
  dogGuidePath,
  message,
}: {
  children: ReactNode;
  dogGuidePath: string;
  message: ReactNode;
}) {
  const pathname = usePathname();
  return pathname.replace(/\/$/, "") === dogGuidePath ? message : children;
}
