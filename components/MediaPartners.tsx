
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const associationPartners = [
  {
    name: "FACE",
    logo: "/images/association-partners/face.png",
  },
  {
    name: "Partner 1",
    logo: "/images/association-partners/partner-1.png",
  },
  {
    name: "Partner 2",
    logo: "/images/association-partners/partner-2.png",
  },
  {
    name: "India BCF",
    logo: "/images/association-partners/indiabcf.png",
  },
];

const mediaPartners = [
  {
    name: "Media Partner 1",
    logo: "/images/media-partners/partner-1.png",
  },
  {
    name: "Media Partner 2",
    logo: "/images/media-partners/partner-2.jpg",
  },
  {
    name: "Media Partner 3",
    logo: "/images/media-partners/partner-3.png",
  },
  {
    name: "Media Partner 4",
    logo: "/images/media-partners/partner-4.png",
  },
  {
    name: "Media Partner 5",
    logo: "/images/media-partners/partner-5.png",
  },
  {
    name: "Media Partner 6",
    logo: "/images/media-partners/partner-6.png",
  },
];

function PartnerMarquee({
  partners,
  reduceMotion,
}: {
  partners: { name: string; logo: string }[];
  reduceMotion: boolean | null;
}) {
  const duplicatedPartners = [...partners, ...partners];

  return (
    <div className="relative mt-8 overflow-hidden">
      {/* Left fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent sm:w-28" />

      {/* Right fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent sm:w-28" />

      <motion.div
        className="flex w-max items-center gap-12 sm:gap-16 md:gap-20"
        animate={
          reduceMotion
            ? undefined
            : {
                x: ["0%", "-50%"],
              }
        }
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 35,
            ease: "linear",
          },
        }}
      >
        {duplicatedPartners.map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="relative flex h-20 w-36 shrink-0 items-center justify-center sm:h-24 sm:w-44"
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              fill
              sizes="176px"
              className="object-contain"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function MediaPartners() {
  const reduceMotion = useReducedMotion();

  return (
    <section 
    id="partners"
    className="
    overflow-hidden bg-white py-12 sm:py-16 lg:py-20">

      {/* ====================================== */}
      {/* EDITORIAL PRESENTING PARTNER           */}
      {/* ====================================== */}

      <div className="container-edge mx-auto px-4 sm:px-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-5xl py-8 text-center sm:py-12"
        >
          {/* Section label */}
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-[#155EEF] sm:w-12" />

            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#155EEF] sm:text-xs">
              Official Presenting Partner
            </p>

            <span className="h-px w-8 bg-[#155EEF] sm:w-12" />
          </div>

          {/* OnFinance AI Logo */}
          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, scale: 0.96 }
            }
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto mb-8 h-24 w-full max-w-[280px] sm:h-32 sm:max-w-[340px]"
          >
            <Image
              src="/images/onfinance-ai-logo.png"
              alt="OnFinance AI - Official Presenting Partner"
              fill
              priority
              sizes="340px"
              className="object-contain"
            />
          </motion.div>

          {/* Event branding */}
          <p className="mb-3 text-sm font-medium tracking-wide text-[#71839C] sm:text-base">
            Proudly Presents
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#102A56] sm:text-4xl md:text-5xl">
            Global AI GRCS Summit
          </h2>

          <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-[#155EEF] sm:text-sm">
            India 2027 Edition
          </p>

          {/* Decorative divider */}
          <div className="mx-auto my-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#E8EDF5]" />

            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A46D]" />

            <span className="h-px w-10 bg-[#E8EDF5]" />
          </div>

          {/* Event details */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71839C] sm:text-xs">
            <span>21 January 2027</span>

            <span className="hidden h-1 w-1 rounded-full bg-[#C5A46D] sm:block" />

            <span>Mumbai, India</span>
          </div>
        </motion.div>
      </div>

      {/* ====================================== */}
      {/* SEPARATOR                              */}
      {/* ====================================== */}

      <div className="container-edge mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-6xl border-t border-[#E8EDF5]" />
      </div>

      {/* ====================================== */}
      {/* ASSOCIATION PARTNERS                   */}
      {/* ====================================== */}

      <div className="container-edge mx-auto px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#155EEF] sm:text-xs">
            Supporting Organisations
          </p>

          <h3 className="text-2xl font-semibold tracking-tight text-[#102A56] sm:text-3xl">
            Association Partners
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#71839C]">
            Collaborating with leading organisations to advance governance,
            risk, compliance and technology leadership.
          </p>
        </motion.div>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 sm:grid-cols-4 sm:gap-x-12">
          {associationPartners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={
                reduceMotion ? false : { opacity: 0, y: 15 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="relative h-16 w-full max-w-[150px] sm:h-20"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                fill
                sizes="150px"
                className="object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ====================================== */}
      {/* MEDIA PARTNERS                         */}
      {/* ====================================== */}

      <div className="container-edge mx-auto px-4 pt-4 sm:px-6 sm:pt-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#155EEF] sm:text-xs">
            Amplifying Industry Conversations
          </p>

          <h3 className="text-2xl font-semibold tracking-tight text-[#102A56] sm:text-3xl">
            Media Partners
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#71839C]">
            Our media partners help bring the conversations, insights and
            innovations from the summit to a wider audience.
          </p>
        </motion.div>

        <PartnerMarquee
          partners={mediaPartners}
          reduceMotion={reduceMotion}
        />
      </div>
    </section>
  );
}
