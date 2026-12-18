"use client";
// The V2 and V3 drafts bring their own navigation, so the standard header steps aside on them.
import { usePathname } from "next/navigation";

export const isDraft = (p: string) => p.startsWith("/v2") || p.startsWith("/v3");
export default function OnlyV1({ children }: { children: React.ReactNode }) {
  return isDraft(usePathname()) ? null : <>{children}</>;
}
