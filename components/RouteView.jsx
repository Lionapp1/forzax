"use client";

import { usePathname } from "next/navigation";

export default function RouteView({ children }) {
  const path = usePathname();
  return <div key={path} className="view">{children}</div>;
}
