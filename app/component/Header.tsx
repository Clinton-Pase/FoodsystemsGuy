
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

type NavigationItem = {
  name: string;
  href: string;
};

export default function Header({
  navigation,
}: {
  navigation: NavigationItem[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const getHref = (href: string) =>
    href.startsWith("#") ? `/${href}` : href;

  return (
    <>
      {/* MAIN HEADER */}
      <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 text-forest backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-3 lg:px-16 lg:py-4">

          {/* LOGO */}
          <a
            href="/#home"
            aria-label="The Food Systems Guy homepage"
            className="group inline-flex shrink-0 items-center"
          >
            <Image
              src="/images/logo.png"
              alt="The Food Systems Guy logo"
              width={140}
              height={140}
              priority
              className="h-auto w-[85px] object-contain transition-transform duration-300 group-hover:scale-105 group-active:scale-95 lg:w-[110px]"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 text-sm font-medium lg:flex xl:gap-10"
          >
            {navigation.map((item) => (
              <a
                key={item.name}
                href={getHref(item.href)}
                className="relative whitespace-nowrap py-2 transition-colors duration-300 hover:text-tomato active:text-tomato focus-visible:text-tomato after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-tomato after:transition-transform after:duration-300 hover:after:scale-x-100 active:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* DESKTOP CTA */}
          <a
            href="/#contact"
            className="group hidden shrink-0 items-center justify-center gap-4 bg-forest px-7 py-4 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-tomato active:scale-[0.97] active:bg-tomato focus-visible:bg-tomato lg:inline-flex"
          >
            Let&apos;s connect

          </a>

          {/* MOBILE MENU TRIGGER */}
          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="group flex min-h-12 items-center gap-3 text-xs font-semibold tracking-[0.12em] transition-colors duration-300 hover:text-tomato active:text-tomato lg:hidden"
          >
            MENU

            <span className="flex w-7 flex-col items-end gap-[6px]">
              <span className="h-[2px] w-7 bg-current transition-all duration-300 group-hover:w-5 group-active:w-5" />

              <span className="h-[2px] w-5 bg-current transition-all duration-300 group-hover:w-7 group-active:w-7" />
            </span>
          </button>
        </div>
      </header>

      {/* MOBILE SLIDING NAVIGATION */}
      <aside
        id="mobile-navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[100] flex h-dvh flex-col overflow-y-auto bg-cream px-6 py-6 text-forest transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-10 lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* DRAWER HEADER */}
        <div className="flex items-center justify-between border-b border-forest/10 pb-5">

          <a
            href="/#home"
            aria-label="Return to homepage"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="The Food Systems Guy logo"
              width={140}
              height={140}
              className="h-auto w-[85px] object-contain transition-transform duration-300 active:scale-95"
            />
          </a>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="group flex min-h-12 items-center gap-3 text-xs font-semibold tracking-[0.12em] transition-colors duration-300 hover:text-tomato active:text-tomato"
          >
            CLOSE

            <span
              aria-hidden="true"
              className="text-4xl font-light leading-none transition-transform duration-300 group-hover:rotate-90 group-active:rotate-90"
            >
              ×
            </span>
          </button>
        </div>

        {/* MOBILE NAVIGATION LINKS */}
        <nav
          aria-label="Mobile navigation"
          className="my-8 flex flex-1 flex-col justify-center"
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-tomato">
            Navigation
          </p>

          {navigation.map((item, index) => (
            <a
              key={item.name}
              href={getHref(item.href)}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-5 border-b border-forest/15 py-5 transition-all duration-300 hover:border-tomato hover:pl-2 hover:text-tomato active:border-tomato active:pl-2 active:text-tomato focus-visible:text-tomato"
            >
              <span className="text-xs font-medium tracking-widest text-tomato">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="flex-1 font-heading text-[clamp(2rem,8vw,3.5rem)] font-bold leading-none tracking-[-0.045em]">
                {item.name}
              </span>

              <span
                aria-hidden="true"
                className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-active:-translate-y-1 group-active:translate-x-1"
              >
                ↗
              </span>
            </a>
          ))}
        </nav>

        {/* MOBILE CTA */}
        <a
          href="/#contact"
          onClick={() => setMenuOpen(false)}
          className="group flex w-full items-center justify-between bg-forest px-7 py-5 text-base font-semibold text-cream transition-all duration-300 hover:bg-tomato active:scale-[0.98] active:bg-tomato focus-visible:bg-tomato"
        >
          Let&apos;s connect

        </a>

        {/* DRAWER FOOTER */}
        <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
          Food. People. Systems.
        </p>
      </aside>
    </>
  );
}
