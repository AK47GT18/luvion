"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoPlaceholder } from "./LogoPlaceholder";

const DESKTOP_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

const MOBILE_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/motorcycle", label: "Electric Motorcycle" },
  { href: "/kabaza-management", label: "Kabaza Management" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const hasFullHero =
    pathname === "/" || pathname === "/about" || pathname === "/services";

  const [pastHero, setPastHero] = useState(!hasFullHero);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setHidden(false);
    setPastHero(
      pathname !== "/" && pathname !== "/about" && pathname !== "/services"
    );
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const heroThreshold =
        pathname === "/"
          ? Math.max(320, window.innerHeight * 0.72)
          : hasFullHero
            ? Math.max(220, window.innerHeight * 0.36)
            : 20;

      setPastHero(hasFullHero ? currentY > heroThreshold : true);

      if (menuOpen || currentY < 80) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (delta > 10) {
        setHidden(true);
      } else if (delta < -10) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasFullHero, pathname, menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const solid = pastHero || menuOpen;
  const isContact = pathname === "/contact";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-transform duration-250 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`transition-colors duration-250 ${
          solid
            ? isContact
              ? "bg-soft text-ink"
              : "border-b border-border-subtle bg-white/95 text-ink backdrop-blur-md"
            : "bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <LogoPlaceholder tone={solid ? "dark" : "light"} />

          {/* Desktop Navigation — Clean Editorial Text Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {DESKTOP_NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link relative flex flex-col gap-0.5 py-1 font-sans text-[15px] font-medium tracking-tight transition-colors duration-200 ${
                    solid
                      ? active
                        ? "text-ink"
                        : "text-ink/75 hover:text-ink"
                      : active
                        ? "text-white"
                        : "text-white/85 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`nav-link-line h-px ${
                      solid ? "bg-primary" : "bg-lilac"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/book-a-ride"
              className="roll-group hidden items-center gap-2 rounded-[8px] bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-hover active:scale-[0.98] sm:inline-flex"
            >
              <span className="roll-track">
                <span>Book a ride</span>
                <span aria-hidden="true">Book a ride</span>
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="arrow-turn"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`relative flex h-11 w-11 items-center justify-center bg-transparent transition-opacity duration-200 hover:opacity-75 lg:hidden ${
                solid ? "text-ink" : "text-white"
              }`}
            >
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
              <div className="relative h-4 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-all duration-150 ease-out ${
                    menuOpen ? "scale-x-0 opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                    menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer — Clean Editorial Menu (No Numbers, No Duplicates) */}
      <div
        id="mobile-nav-drawer"
        hidden={!menuOpen}
        className={`border-b border-border-subtle bg-white/98 px-6 pb-7 pt-4 shadow-xl backdrop-blur-md transition-all duration-250 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="divide-y divide-border-subtle border-y border-border-subtle"
        >
          {MOBILE_NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group flex min-h-[52px] items-center justify-between py-3 text-base font-medium tracking-tight transition-colors duration-200 ${
                  active
                    ? "border-l-2 border-primary pl-3 font-semibold text-primary"
                    : "text-ink hover:text-primary"
                }`}
              >
                <span>{item.label}</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={`transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    active ? "text-primary" : "text-ink-muted"
                  }`}
                >
                  <path
                    d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            );
          })}
        </nav>

        <div className="mt-5">
          <Link
            href="/book-a-ride"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[8px] bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-hover active:scale-[0.98]"
          >
            <span>Book a Ride</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
