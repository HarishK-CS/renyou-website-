"use client";
// The V2, V3 and V4 drafts bring their own navigation, so the standard header steps aside on them.
import { usePathname } from "next/navigation";

export const isDraft = (p: string) => p.startsWith("/v2") || p.startsWith("/v3") || p.startsWith("/v4");
// Shows `v4` on the V4 draft and its sub-pages, and `children` everywhere else.
export function V4Or({ v4, children }: { v4: React.ReactNode; children: React.ReactNode }) {
  return usePathname().startsWith("/v4") ? <>{v4}</> : <>{children}</>;
}
export default function OnlyV1({ children }: { children: React.ReactNode }) {
  return isDraft(usePathname()) ? null : <>{children}</>;
}
