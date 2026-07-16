"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="site-nav">
      <Link href="/" className="site-nav-logo">
        CLAUDE <span className="outline">CODE</span>
      </Link>
      <div className="site-nav-links">
        <Link href="/" className={pathname === "/" ? "active" : ""}>
          Glossary
        </Link>
        <Link href="/course" className={pathname === "/course" ? "active" : ""}>
          Course
        </Link>
      </div>
    </nav>
  );
}
