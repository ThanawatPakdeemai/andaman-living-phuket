"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/atoms/icon";
import type { CategoryFilter } from "@/stores/listing-store";
import { cn } from "@/lib/utils";
import Image from "next/image";

type Cat = Exclude<CategoryFilter, "ทั้งหมด">;
const cats: { label: Cat; href: string }[] = [
  { label: "บ้าน", href: "/home" },
  { label: "คอนโดมิเนียม", href: "/condominium" },
  { label: "ที่ดิน", href: "/land" },
];
const base =
  "px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change";
const idle = "text-light-on-surface hover:bg-light-surface-container-low";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isLoan = pathname === "/loan-calculator";
  const isContact = pathname === "/contact-us";

  const loanHref = "/loan-calculator";
  const contactHref = "/contact-us";
  const bookHref = "/book-viewing";
  const catItem = (
    c: { label: Cat; href: string },
    cls: (active: boolean) => string,
  ) => {
    const active = pathname === c.href;
    return (
      <Link
        key={c.label}
        href={c.href}
        aria-current={active ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={cls(active)}
      >
        {c.label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
            {/* <Icon name="waves" size={22} /> */}
            <Image
              src="/images/logo.avif"
              alt="Andaman Living Logo"
              width={42}
              height={42}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-surface leading-tight">
              Andaman Living
            </span>
            <span className="font-label text-label-sm text-light-primary">
              Phuket Real Estate
            </span>
          </div>
        </Link>

        <nav
          aria-label="เมนูหลัก"
          className="hidden lg:flex items-center gap-1"
        >
          {cats.map((c) =>
            catItem(c, (active) =>
              cn(
                base,
                "cursor-pointer",
                active
                  ? "bg-light-surface-container-low text-light-primary"
                  : cn(idle, "hover:text-light-primary"),
              ),
            ),
          )}
          <Link
            href={loanHref}
            aria-current={isLoan ? "page" : undefined}
            className={cn(
              base,
              isLoan
                ? "bg-light-surface-container-low text-light-secondary"
                : cn(idle, "hover:text-light-secondary"),
            )}
          >
            คำนวณสินเชื่อ
          </Link>
          <Link
            href={bookHref}
            aria-current={pathname === bookHref ? "page" : undefined}
            className={cn(
              base,
              pathname === bookHref
                ? "bg-light-surface-container-low text-light-primary"
                : cn(idle, "hover:text-light-primary"),
            )}
          >
            นัดชมบ้าน
          </Link>
          <Link
            href={contactHref}
            aria-current={isContact ? "page" : undefined}
            className={cn(
              base,
              isContact
                ? "bg-light-surface-container-low text-light-primary"
                : cn(idle, "hover:text-light-primary"),
            )}
          >
            ติดต่อเรา
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={contactHref}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            <Icon name="add_home" size={18} />
            <span className="font-label text-label-lg">ฝากขาย / เช่า</span>
          </Link>
          <button
            type="button"
            aria-label="เปิดเมนูนำทาง"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3"
      >
        <nav aria-label="เมนูมือถือ" className="flex flex-col gap-1">
          {cats.map((c) =>
            catItem(c, (active) =>
              cn(
                "text-left px-3 py-2.5 rounded font-label text-label-lg cursor-pointer",
                active
                  ? "text-light-primary bg-light-surface-container-low"
                  : "text-light-on-surface hover:bg-light-surface-container-low",
              ),
            ),
          )}
          <Link
            href={loanHref}
            onClick={() => setOpen(false)}
            className={cn(
              "px-3 py-2.5 rounded font-label text-label-lg",
              isLoan
                ? "text-light-secondary bg-light-surface-container-low"
                : "text-light-on-surface hover:bg-light-surface-container-low",
            )}
          >
            คำนวณสินเชื่อ
          </Link>
          <Link
            href={bookHref}
            onClick={() => setOpen(false)}
            className={cn(
              "px-3 py-2.5 rounded font-label text-label-lg",
              pathname === bookHref
                ? "text-light-primary bg-light-surface-container-low"
                : "text-light-on-surface hover:bg-light-surface-container-low",
            )}
          >
            นัดชมบ้าน
          </Link>
          <Link
            href={contactHref}
            onClick={() => setOpen(false)}
            className={cn(
              "px-3 py-2.5 rounded font-label text-label-lg",
              isContact
                ? "text-light-primary bg-light-surface-container-low"
                : "text-light-on-surface hover:bg-light-surface-container-low",
            )}
          >
            ติดต่อเรา
          </Link>
        </nav>
      </div>
    </header>
  );
}
