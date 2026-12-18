"use client";

import { usePathname } from "next/navigation";

// Patients never see links to the doctor area; those pages stay reachable by direct link.
export function DoctorAreaOnly({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? "";
  return /\/(doctors|demo)(\/|$)/.test(path) ? <>{children}</> : null;
}
