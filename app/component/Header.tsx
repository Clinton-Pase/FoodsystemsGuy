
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

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/20 bg-[#073638]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-16">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3"
          >
            <Image
              src="/images/logo.png"
              alt="The Food Systems Guy logo"
              width={100}
              height={100}
              className="h-12 w-12 rounded-full object-cover transition-transform duration-300 hover:scale-110 active:scale-95"
            />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-8 text-sm lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative py-2 transition-colors duration-300 hover:text-[#ccf21f] active:text-[#ccf21f] focus-visible:text-[#ccf21f] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#ccf21f] after:transition-transform after:duration-300 hover:after:scale-x-100 active:after:scale-x-100 focus-visible:after:scale-x-100"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="group hidden min-w-[180px] items-center justify-center gap-2 bg-[#F4EDE1] px-7 py-4 text-sm font-medium text-[#073638] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ccf21f] active:scale-95 active:bg-[#ccf21f] focus-visible:bg-[#ccf21f] lg:inline-flex"
          >
            Let&apos;s connect

       
          </a>

          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="group flex cursor-pointer items-center gap-3 text-xs tracking-[0.15em] transition-colors duration-300 hover:text-[#ccf21f] active:text-[#ccf21f] lg:hidden"
          >
            MENU

            <span className="flex w-6 flex-col items-end gap-[6px]">
              <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-4 group-active:w-4" />

              <span className="h-px w-4 bg-current transition-all duration-300 group-hover:w-6 group-active:w-6" />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile sliding navigation */}
      <aside
        id="mobile-navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[100] flex h-dvh flex-col overflow-y-auto bg-[#073638] px-6 py-7 text-[#F4EDE1] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-10 lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.22em] text-[#f2f2f2]">
            Navigation
          </span>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="group flex cursor-pointer items-center gap-3 text-xs tracking-[0.15em] transition-colors duration-300 hover:text-[#ccf21f] active:text-[#ccf21f]"
          >
            CLOSE

            <span className="text-3xl font-light leading-none transition-transform duration-300 group-hover:rotate-90 group-active:rotate-90">
              ×
            </span>
          </button>
        </div>

        {/* Mobile navigation links */}
        <nav className="my-10 flex flex-1 flex-col justify-center">
          {navigation.map((item, index) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-5 border-b border-white/20 py-5 transition-all duration-300 hover:border-[#ccf21f] hover:pl-3 hover:text-[#ccf21f] active:border-[#ccf21f] active:pl-3 active:text-[#ccf21f] focus-visible:text-[#ccf21f]"
            >
              <span className="text-xs tracking-widest text-[#ccf21f]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-[clamp(2rem,9vw,4rem)] font-medium leading-none tracking-[-0.05em]">
                {item.name}
              </span>

            </a>
          ))}
        </nav>

        {/* Mobile CTA */}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="group flex w-full items-center justify-center gap-3 bg-[#F4EDE1] px-8 py-5 text-base font-medium text-[#073638] transition-all duration-300 hover:bg-[#ccf21f] active:scale-[0.97] active:bg-[#ccf21f] focus-visible:bg-[#ccf21f]"
        >
          Let&apos;s connect

        
        </a>

        {/* Drawer footer */}
        <p className="mt-7 text-[10px] uppercase tracking-[0.22em] text-[#9DBCB5]">
          Food. People. Systems.
        </p>
      </aside>
    </>
  );
}
