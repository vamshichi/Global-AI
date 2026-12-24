
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Award,
  Sparkles,
} from "lucide-react";

// FEATURED PRESENTING PARTNER SPEAKER
const featuredSpeaker = {
  name: "Anuj Srivastava",
  designation: "Co-Founder & CEO",
  organisation: "OnFinance AI",
  image: "/images/speakers/anuj-srivastava.png",
  recognition: "Forbes 30 Under 30 Asia Honouree",
  bio: `Anuj Srivastava is the Co-Founder and CEO of OnFinance AI, India's leading agentic AI company for banking and financial services. A Forbes 30 Under 30 Asia honouree, he previously worked with global banks, including HSBC, Credit Suisse and Barclays.

He co-founded OnFinance AI to help financial institutions manage the growing volume and complexity of regulatory requirements through AI-powered compliance, risk and audit workflows.

Since its founding in 2023, OnFinance AI has grown to serve over 60 regulated financial institutions across India, the Middle East, Southeast Asia and North America. Backed by Peak XV Partners, the company is powered by NeoGPT, its proprietary BFSI-tuned large language model.`,
};

// EXISTING SPEAKERS
const speakers = [
  {
    id: 0,
    name: "Dr. Pavan Duggal",
    designation:
      "Senior Advocate, Supreme Court of India Expert Authority on Artificial Intelligence Law, Cyber Security & Cybercrime Law",
    organisation:
      "Founder and Global Chairman, International AI Accountability Forum",
    image: "/images/speakers/Dr. Pavan Duggal.jpg",
  },
  {
    id: 6,
    name: "Ram Mohan Rao",
    designation: "Executive Director",
    organisation: "SEBI",
    image: "/images/speakers/ram-mohan-rao.png",
  },
  {
    id: 7,
    name: "Sanjeev Rastogi",
    designation: "Head – Group Policy Service (Ex. GCC CEO)",
    organisation: "Adani Group",
    image: "/images/speakers/sanjeev-rastogi.png",
  },
  {
    id: 1,
    name: "N. Ramesh",
    designation: "Deputy Director General (Technology)",
    organisation:
      "Department of Telecommunications (DoT), Government of India",
    image: "/images/speakers/n-ramesh.jpeg",
  },
  {
    id: 2,
    name: "Saurabh Gugnani",
    designation:
      "Sr Dir, Global Head – Information Security Engineering, Architecture & Projects",
    organisation: "TMF Group",
    image: "/images/speakers/saurabh-gugnani.PNG",
  },
  {
    id: 4,
    name: "Mayur Kapur",
    designation: "Chief Strategy Officer - Asia",
    organisation: "TransUnion",
    image: "/images/speakers/mayur-kapur.jpg",
  },
  {
    id: 8,
    name: "Ashish Aggarwal",
    designation: "Vice President, Head of Public Policy",
    organisation: "NASSCOM",
    image: "/images/speakers/ashish-aggarwal.jpg",
  },
  {
    id: 12,
    name: "Binit Jha",
    designation: "Chief Data Officer",
    organisation: "IDBI Bank",
    image: "/images/speakers/binit-jha.png",
  },
  {
    id: 10,
    name: "Amit Ghodekar",
    designation: "Global CISO",
    organisation: "Aramex International",
    image: "/images/speakers/amit-ghodekar.png",
  },
  {
    id: 5,
    name: "Dr. Saurabh Pramanick, PhD",
    designation: "Data and AI Governance Officer",
    organisation: "Bank Muscat",
    image: "/images/speakers/saurabh-pramanick.jpg",
  },
  {
    id: 3,
    name: "Neelaksshi Shaalla",
    designation: "Chief Risk Officer",
    organisation: "Bharti AXA Life Insurance",
    image: "/images/speakers/neelaksshi-shaalla.jpg",
  },
  {
    id: 9,
    name: "Krishnanand B",
    designation:
      "Chief Privacy, AI Governance, and Data Protection",
    organisation: "IDBI Bank",
    image: "/images/speakers/krishnanand-b.jpg",
  },
  {
    id: 11,
    name: "Prafful Goel",
    designation: "CISO",
    organisation: "Indifi Capital",
    image: "/images/speakers/prafful-goel.jpg",
  },
  {
    id: 13,
    name: "Prasanna Lohar",
    designation: "Founder",
    organisation: "India Blockchain Forum",
    image: "/images/speakers/prasanna-lohar.jpeg",
  },
  {
    id: 14,
    name: "Pravin Kumar",
    designation:
      "Chief Market Information Security Officer and Data Protection Officer",
    organisation:
      "National Payments Corporation Of India (NPCI)",
    image: "/images/speakers/pravin-kumar.png",
  },
  {
    id: 15,
    name: "Gaurav Malhotra",
    designation: "Chief Compliance Officer",
    organisation: "Tata AIA Life Insurance",
    image: "/images/speakers/gaurav-malhotra.png",
  },
  {
    id: 16,
    name: "Dr. Shabbir Badra",
    designation: "Vice President IT & Security",
    organisation: "Apraava Energy",
    image: "/images/speakers/shabbir-badra.jpeg",
  },
  {
    id: 17,
    name: "Sireesh Sriramula",
    designation: "Managing Director",
    organisation: "State Street",
    image: "/images/speakers/sireesh-sriramula.jpg",
  },
  {
    id: 18,
    name: "Sarang B. Nagmote",
    designation: "Data Protection Officer (DPO)",
    organisation: "Bandhan Bank",
    image: "/images/speakers/sarang-nagmote.jpeg",
  },
];

export function SpeakersSection() {
  const reducedMotion = useReducedMotion();
  const [showFullBio, setShowFullBio] = useState(false);

  return (
    <section
      id="speakers"
      className="relative overflow-hidden bg-[#102A56] py-14 text-white sm:py-18 lg:py-24"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#2866B5]/15 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#2866B5]/10 blur-[120px]" />

      <div className="container-edge relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">

        {/* SECTION HEADING */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={
            reducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-9 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-7 bg-[#C5A46D]" />

              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D8BD8B] sm:text-[10px]">
                Meet the Experts
              </p>
            </div>

            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Featured{" "}
              <span className="text-[#A9C9F3]">
                Speakers.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-6 text-blue-100/70 sm:text-sm">
            Leaders shaping the future of AI governance, risk,
            compliance and enterprise security.
          </p>
        </motion.div>

        {/* PRESENTING PARTNER FEATURED SPEAKER */}
        <motion.article
          initial={
            reducedMotion ? false : { opacity: 0, y: 25 }
          }
          whileInView={
            reducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-14 overflow-hidden border border-[#C5A46D]/40 bg-[#173664] shadow-xl sm:mb-16"
        >
          {/* TOP PARTNER LABEL */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0D2346]/60 px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <Sparkles
                size={16}
                className="text-[#D8BD8B]"
              />

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D8BD8B] sm:text-xs">
                Official Presenting Partner Speaker
              </p>
            </div>

            <span className="border border-[#C5A46D]/40 bg-[#C5A46D]/10 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E7CB98]">
              OnFinance AI Presents
            </span>
          </div>

          {/* FEATURED SPEAKER CONTENT */}
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.4fr]">

            {/* SPEAKER IMAGE */}
            <div className="relative min-h-[340px] overflow-hidden bg-[#1B3C6B] sm:min-h-[440px]">
              <Image
                src={featuredSpeaker.image}
                alt={`Portrait of ${featuredSpeaker.name}`}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 40vw"
                className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071B39]/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5">
                <span className="bg-[#C5A46D] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#102A56]">
                  Presenting Partner
                </span>
              </div>
            </div>

            {/* SPEAKER DETAILS */}
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">

              <div className="mb-5 flex items-center gap-2">
                <span className="h-px w-8 bg-[#C5A46D]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8BD8B]">
                  Featured Speaker
                </p>
              </div>

              <h3 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                {featuredSpeaker.name}
              </h3>

              <p className="mt-3 text-sm font-medium text-[#A9C9F3] sm:text-base">
                {featuredSpeaker.designation}
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                {featuredSpeaker.organisation}
              </p>

              {/* RECOGNITION */}
              <div className="mt-5 flex items-center gap-3 border-y border-white/10 py-4">
                <Award
                  size={21}
                  className="shrink-0 text-[#D8BD8B]"
                />

                <p className="text-xs font-medium text-blue-100/90 sm:text-sm">
                  {featuredSpeaker.recognition}
                </p>
              </div>

              {/* BIOGRAPHY */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8BD8B]">
                  About the Speaker
                </p>

                <div className="mt-3 space-y-3 text-sm leading-7 text-blue-100/75">
                  {featuredSpeaker.bio
                    .split("\n\n")
                    .slice(0, showFullBio ? undefined : 1)
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowFullBio((current) => !current)
                  }
                  aria-expanded={showFullBio}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#D8BD8B] transition-colors hover:text-white"
                >
                  {showFullBio ? "Read Less" : "Read Full Biography"}

                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${
                      showFullBio ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>
        </motion.article>

        {/* OTHER SPEAKERS HEADING */}
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-8 bg-[#C5A46D]" />

          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8BD8B]">
            Other Distinguished Speakers
          </h3>
        </div>

        {/* COMPACT SPEAKER CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {speakers.map((speaker, index) => (
            <motion.article
              key={speaker.id}
              initial={
                reducedMotion ? false : { opacity: 0, y: 20 }
              }
              whileInView={
                reducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : (index % 4) * 0.1,
              }}
              className="group min-w-0"
            >
              {/* PORTRAIT */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1B3C6B] sm:aspect-[5/4]">
                <Image
                  src={speaker.image}
                  alt={`Portrait of ${speaker.name}`}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071B39]/75 via-transparent to-transparent" />
              </div>

              {/* SPEAKER INFORMATION */}
              <div className="border-b border-white/20 px-1 py-4 sm:py-5">
                <div className="mb-3 h-px w-8 bg-[#C5A46D] transition-all duration-300 group-hover:w-14" />

                <h3 className="text-lg font-medium tracking-[-0.025em] text-white sm:text-xl">
                  {speaker.name}
                </h3>

                <p className="mt-2 text-xs font-medium leading-5 text-blue-100/90">
                  {speaker.designation}
                </p>

                <p className="mt-2 text-[11px] leading-5 text-blue-100/55">
                  {speaker.organisation}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
