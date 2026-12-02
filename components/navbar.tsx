
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "@/data/nav";
import { cn } from "@/lib/utils";
import Image from "next/image";

import { useRegistrationModal } from "@/components/RegistrationModalProvider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { openForm } = useRegistrationModal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const openPartnership = () => {
    setOpen(false);
    openForm("sponsor");
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.08] bg-[#05070B]/85 backdrop-blur-2xl"
            : "bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 transition-all duration-500 md:px-10 xl:px-16",
            scrolled ? "py-3" : "py-5 md:py-7"
          )}
        >
          {/* LOGO */}
          <a
            href="#home"
            aria-label="Global AI GRCS Summit home"
            className="relative z-10 flex shrink-0 items-center"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logo.png"
              alt="Global AI GRCS Summit"
              width={180}
              height={60}
              priority
              className={cn(
                "h-12 w-auto object-contain transition-all duration-500 md:h-[58px]",
                scrolled && "md:h-[48px]"
              )}
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 xl:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-[12px] font-medium tracking-wide text-white/65 transition-colors duration-300 hover:text-white"
              >
                {link.label}

                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#5478FF] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* DESKTOP SPONSOR CTA */}
          <div className="hidden items-center xl:flex">
            <button
              type="button"
              onClick={openPartnership}
              className="group flex items-center gap-3 rounded-full bg-[#5478FF] px-6 py-3 text-xs font-semibold text-white shadow-lg shadow-[#5478FF]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3E6BFF] hover:shadow-[#5478FF]/40"
            >
              <span>Become a Sponsor</span>

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/10 xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-75px)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#05070B] shadow-2xl shadow-black/30 xl:hidden"
            >
              <div className="flex flex-col px-5 pb-8 pt-4 sm:px-8 md:px-10">
                {/* NAVIGATION LINKS */}
                <nav className="flex flex-col">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.04,
                        duration: 0.3,
                      }}
                      className="group flex min-h-[54px] items-center justify-between gap-3 border-b border-white/[0.08] py-4 text-sm font-medium text-white/75 transition-colors hover:text-white sm:text-base"
                    >
                      <span>{link.label}</span>

                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </motion.a>
                  ))}
                </nav>

                {/* MOBILE SPONSOR CTA */}
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={openPartnership}
                    className="group flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#5478FF] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5478FF]/20 transition-all duration-300 hover:bg-[#3E6BFF]"
                  >
                    <span>Become a Sponsor</span>

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
