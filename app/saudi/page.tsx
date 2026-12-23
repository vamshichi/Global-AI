import Link from "next/link";
import {
  ArrowLeft,
  Globe2,
  Sparkles,
  CalendarDays,
  MapPin,
} from "lucide-react";

export default function SaudiArabiaPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#081629] px-5 py-16 text-white">
      {/* Background effects */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#D6B36A]/10 blur-[120px]" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D6B36A]/40 bg-[#D6B36A]/10 px-5 py-2 text-sm font-medium tracking-widest text-[#D6B36A]">
          <Sparkles size={16} />
          SAUDI ARABIA EDITION 2027
        </div>

        <div className="mb-7 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#D6B36A]/30 bg-[#D6B36A]/10">
            <Globe2 size={38} className="text-[#D6B36A]" />
          </div>
        </div>

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#D6B36A]">
          Global AI GRCS Summit
        </p>

        <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
          AI GRCS Summit
          <span className="mt-2 block text-[#D6B36A]">
            Saudi Arabia 2027
          </span>
        </h1>

        <div className="mx-auto my-8 h-px w-24 bg-[#D6B36A]" />

        <h2 className="mb-5 text-2xl font-semibold sm:text-3xl">
          Leading the Future of Trusted AI.
        </h2>

        <p className="mx-auto max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
          Join technology leaders, business executives and decision-makers
          in Riyadh for the Global AI GRCS Summit 2027. Explore the future
          of AI Governance, Risk, Compliance and Security, and discover
          how organisations can build trust and accountability into
          their AI strategies.
        </p>

        {/* Event details */}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
            <CalendarDays className="text-[#D6B36A]" size={20} />
            <div className="text-left">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Event Date
              </p>
              <p className="font-semibold">19 October 2027</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
            <MapPin className="text-[#D6B36A]" size={20} />
            <div className="text-left">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Location
              </p>
              <p className="font-semibold">Riyadh, Saudi Arabia</p>
            </div>
          </div>
        </div>

        <p className="mt-9 text-sm font-semibold tracking-wider text-[#D6B36A]">
          GOVERNANCE &nbsp; | &nbsp; RISK &nbsp; | &nbsp; COMPLIANCE
          &nbsp; | &nbsp; SECURITY
        </p>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-medium transition hover:border-[#D6B36A] hover:text-[#D6B36A]"
        >
          <ArrowLeft size={16} />
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}