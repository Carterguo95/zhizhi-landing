"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["#top", "探索知之"],
  ["#journey", "App 预览"],
  ["#method", "为什么是知之"],
  ["#journal", "知之手记"],
  ["#faq", "常见问题"],
];

export function SiteNav() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header" data-open={open}>
      <nav
        aria-label="主导航"
        className="nav-shell flex items-center justify-between"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <a
          className="brand inline-flex items-center"
          href={home ? "#top" : "/"}
          onClick={() => setOpen(false)}
        >
          <Image src="/mark.svg" alt="" width="54" height="54" unoptimized />
          <span>知之</span>
          <span className="wordmark">ZHIZHI</span>
        </a>
        <div id="navigation" className="nav-links">
          {links.map(([href, name]) => (
            <a key={href} href={home ? href : "/" + href} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a className="pill nav-action" href="#waitlist" onClick={() => setOpen(false)}>
            申请内测 <ArrowUpRight size={16} />
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "收起导航" : "展开导航"}
            onClick={() => setOpen(!open)}
            className="grid size-10 place-items-center md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
