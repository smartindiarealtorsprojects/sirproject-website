"use client";

import { usePathname } from "next/navigation";

/** Renders the public site's chrome (intro, navbar, footer) everywhere except the admin area. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
