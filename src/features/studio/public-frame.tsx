"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PublicFrame({ children }: { children: ReactNode }) {
  const path = usePathname();
  return path === "/studio" || path?.startsWith("/studio/") ? null : children;
}
