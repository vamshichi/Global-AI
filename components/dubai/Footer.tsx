"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Mail,
  Globe2,
} from "lucide-react";
import { useRegistrationModal } from "@/components/dubai/RegistrationModalProvider";

export default function Footer() {
  const navigation = [
    { label: "Home", href: "#home" },
    { label: "About Summit", href: "#about" },
    { label: "Why Dubai", href: "#why-dubai" },
    { label: "Agenda", href: "#agenda" },
    { label: "Speakers", href: "#speakers" },
    { label: "Sponsors", href: "#sponsors" },
  ];

  const { openRegistration } = useRegistrationModal();

  return (
    <footer className="relative overflow-hidden bg-[#07111f] text-white">

      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40
          right-0 h-96 w-96 rounded-full
          bg-amber-300/[0.05] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0
          left-0 h-72 w-72 rounded-full
          bg-blue-500/[0.05] blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5
        sm:px-10 lg:px-16 xl:px-24">

        {/* Top CTA */}
        <div className="flex flex-col justify-between gap-8
          border-b border-white/10 py-14
          md:flex-row md:items-center lg:py-16">

          <div className="max-w-2xl">
            <p className="mb-4 text-[10px] font-semibold
              uppercase tracking-[0.3em] text-[#D6B779]">
              Be Part of the Conversation
            </p>

            <h2 className="text-3xl font-light leading-tight
              tracking-tight sm:text-4xl lg:text-5xl">
              Shape the Future of
              <span className="block font-medium text-[#D6B779]">
                Trusted AI.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7
              text-white/55">
              Join industry leaders, technology innovators,
              and decision-makers shaping responsible and
              secure AI adoption across the GCC.
            </p>
          </div>

          
<div className="flex flex-col gap-3 sm:flex-row">

  {/* Delegate */}
  <button
    type="button"
    onClick={() => openRegistration("delegate")}
    className="group inline-flex min-h-12 items-center
      justify-center gap-3 bg-[#D6B779] px-7 py-4
      text-[10px] font-bold uppercase tracking-[0.14em]
      text-[#07111f] transition-all duration-300
      hover:bg-[#edce91]"
  >
    Apply for Delegate Invitation
    <ArrowRight
      size={15}
      className="transition-transform group-hover:translate-x-1"
    />
  </button>

  {/* Sponsor */}
  <button
    type="button"
    onClick={() => openRegistration("sponsor")}
    className="inline-flex min-h-12 items-center
      justify-center gap-3 border border-white/20
      px-7 py-4 text-[10px] font-semibold uppercase
      tracking-[0.14em] text-white transition-all
      hover:border-[#D6B779] hover:text-[#D6B779]"
  >
    Become a Sponsor
    <ArrowUpRight size={15} />
  </button>

  {/* Speaker */}
  <button
    type="button"
    onClick={() => openRegistration("speaker")}
    className="inline-flex min-h-12 items-center
      justify-center gap-3 border border-white/20
      px-7 py-4 text-[10px] font-semibold uppercase
      tracking-[0.14em] text-white transition-all
      hover:border-[#D6B779] hover:text-[#D6B779]"
  >
    Become a Speaker
    <ArrowUpRight size={15} />
  </button>

</div>

        </div>

        {/* Main Footer */}
        <div className="grid gap-12 py-14
          sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Branding */}
          <div className="lg:col-span-1">

            <Link href="#home" className="inline-block">
              <Image 
                src="/dubai/dubai-logo.png"
                alt="Global AI GRCS"
                width={100}
                height={40}
              />
            </Link>

            <p className="mt-6 max-w-xs text-sm
              leading-7 text-white/50">
              Where AI innovation meets trust, regulation,
              governance, and enterprise security.
            </p>

            <div className="mt-6 flex items-center gap-2
              text-xs text-[#D6B779]">
              <Globe2 size={15} />
              Dubai, United Arab Emirates
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-[10px] font-bold
              uppercase tracking-[0.22em] text-[#D6B779]">
              Explore
            </h3>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center
                      gap-2 text-sm text-white/55
                      transition-colors hover:text-[#D6B779]"
                  >
                    {item.label}

                    <ArrowUpRight
                      size={12}
                      className="opacity-0 transition-all
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                        group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Details */}
          <div>
            <h3 className="mb-6 text-[10px] font-bold
              uppercase tracking-[0.22em] text-[#D6B779]">
              Event Details
            </h3>

            <div className="space-y-6">

              <div className="flex items-start gap-3">
                <CalendarDays
                  size={17}
                  className="mt-0.5 shrink-0 text-[#D6B779]"
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-sm text-white">
                    7–8 April 2027
                  </p>
                  <p className="mt-1 text-xs text-white/45">
                    Dubai Edition
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#D6B779]"
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-sm text-white">
                    Dubai
                  </p>
                  <p className="mt-1 text-xs leading-5
                    text-white/45">
                    United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe2
                  size={17}
                  className="mt-0.5 shrink-0 text-[#D6B779]"
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-sm text-white">
                    UAE & GCC
                  </p>
                  <p className="mt-1 text-xs text-white/45">
                    Regional focus, global relevance
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-[10px] font-bold
              uppercase tracking-[0.22em] text-[#D6B779]">
              Get in Touch
            </h3>

            <p className="mb-5 text-sm leading-6
              text-white/50">
              Interested in speaking, attending, or
              exploring partnership opportunities?
            </p>

            <a
              href="mailto:info@globalbusinesssummits.com"
              className="group inline-flex items-center gap-3
                break-all text-sm text-white/80
                transition-colors hover:text-[#D6B779]"
            >
              <Mail size={16} className="shrink-0 text-[#D6B779]" />
              info@globalbusinesssummits.com
            </a>

            <div className="mt-8">
              <p className="text-[9px] uppercase
                tracking-[0.2em] text-white/35">
                Organised By
              </p>

              <p className="mt-2 text-sm font-semibold
                tracking-wide text-white/80">
                Global Business Summits Group
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col justify-between gap-5
          border-t border-white/10 py-7
          sm:flex-row sm:items-center">

          <p className="text-[10px] tracking-wide text-white/40">
            © {new Date().getFullYear()} Global AI GRCS Summit.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-[10px] text-white/40
                transition-colors hover:text-[#D6B779]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[10px] text-white/40
                transition-colors hover:text-[#D6B779]"
            >
              Terms & Conditions
            </Link>

            <Link
              href="#home"
              className="group flex items-center gap-2
                text-[10px] font-semibold uppercase
                tracking-[0.15em] text-[#D6B779]
                transition-colors hover:text-white"
            >
              Back to Top
              <ArrowUpRight
                size={13}
                className="transition-transform
                  group-hover:-translate-y-1
                  group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
