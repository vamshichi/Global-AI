
"use client";

import Image from "next/image";
import { useRegistrationModal } from "@/components/RegistrationModalProvider";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { experiences } from "@/data/experiences";
import { ExperienceCard } from "@/components/experience-card";


export function ExperiencesSection() {
  const [, second, third, fourth, fifth] = experiences;

  const reducedMotion = useReducedMotion();
  const { openForm } = useRegistrationModal();

  // Open form and update URL
  // const openForm = (type: FormType) => {
  //   if (!type) return;

  //   setActiveForm(type);

  //   const params = new URLSearchParams(window.location.search);
  //   params.set("type", type);

  //   const query = params.toString();
  //   const newUrl = `${window.location.pathname}?${query}${window.location.hash}`;

  //   window.history.pushState({ modal: true }, "", newUrl);
  // };

  // Close form and remove type from URL
  // const closeForm = useCallback(() => {
  //   setActiveForm(null);

  //   const params = new URLSearchParams(window.location.search);
  //   params.delete("type");

  //   const query = params.toString();

  //   const newUrl = query
  //     ? `${window.location.pathname}?${query}${window.location.hash}`
  //     : `${window.location.pathname}${window.location.hash}`;

  //   window.history.replaceState({}, "", newUrl);
  // }, []);

  // Open popup when visiting a direct URL
  // useEffect(() => {
  //   const params = new URLSearchParams(window.location.search);
  //   const type = params.get("type");

  //   if (
  //     type === "sponsor" ||
  //     type === "delegate" ||
  //     type === "speaker"
  //   ) {
  //     setActiveForm(type);
  //   }
  // }, []);

  // Handle browser Back and Forward
  // useEffect(() => {
  //   const handlePopState = () => {
  //     const params = new URLSearchParams(window.location.search);
  //     const type = params.get("type");

  //     if (
  //       type === "sponsor" ||
  //       type === "delegate" ||
  //       type === "speaker"
  //     ) {
  //       setActiveForm(type);
  //     } else {
  //       setActiveForm(null);
  //     }
  //   };

  //   window.addEventListener("popstate", handlePopState);

  //   return () => {
  //     window.removeEventListener("popstate", handlePopState);
  //   };
  // }, []);

  const reveal = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardReveal = {
    hidden: { opacity: 0, y: 28 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <>
      <section
        id="experiences"
        className="w-full overflow-hidden bg-white py-10 text-[#102A56] sm:py-14 md:py-16 lg:py-20"
      >
        <div className="container-edge">

          {/* HEADING */}
          <motion.div
            variants={reveal}
            initial={reducedMotion ? false : "hidden"}
            whileInView={reducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="min-w-0 flex-1">
              <p className="mb-4 pb-2 text-xl font-semibold uppercase leading-tight tracking-[0.12em] text-[#2866B5] sm:text-2xl md:text-3xl sm:tracking-[0.16em]">
                What you will Experience At The Summit
              </p>

              <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-semibold leading-tight tracking-tight">
                More than a conference.
                <span className="text-[#2866B5]">
                  {" "}A meeting of minds.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-[#526B89] sm:text-base lg:max-w-sm">
              Connect with industry leaders, exchange ideas and explore the
              future of responsible AI.
            </p>
          </motion.div>

          {/* EXPERIENCE GALLERY */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {/* FEATURED IMAGE */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group relative min-h-[260px] overflow-hidden bg-[#102A56] sm:col-span-2 sm:min-h-[320px] lg:min-h-[340px]"
            >
              <Image
                src="/images/executive-networking.png"
                alt="Technology leaders networking at an international conference"
                fill
                priority={false}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071B39]/90 via-[#071B39]/10 to-transparent transition-opacity duration-500 group-hover:from-[#071B39]/95" />

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute bottom-0 left-0 w-full p-4 sm:p-6 md:p-8"
              >
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E7CB98] sm:text-[10px] sm:tracking-[0.18em]">
                  Connect · Collaborate · Lead
                </p>

                <h3 className="text-xl font-semibold text-white sm:text-2xl md:text-3xl">
                  Executive Networking
                </h3>

                <p className="mt-2 max-w-lg text-xs leading-6 text-white/80 sm:text-sm">
                  Build meaningful connections with industry leaders.
                </p>
              </motion.div>
            </motion.div>

            {/* SUPPORTING EXPERIENCES */}
            {[
              { experience: second, index: 0 },
              { experience: third, index: 1 },
              { experience: fourth, index: 2 },
              { experience: fifth, index: 3 },
            ].map(({ experience, index }) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardReveal}
                initial={reducedMotion ? false : "hidden"}
                whileInView={reducedMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.15 }}
                className="min-h-[260px] min-w-0 sm:min-h-[280px]"
              >
                <ExperienceCard experience={experience} delay={0} />
              </motion.div>
            ))}

          </div>

          {/* CTA BUTTONS */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-col gap-3 border-t border-[#E2EAF3] pt-6 min-[480px]:flex-row min-[480px]:flex-wrap sm:mt-9"
          >
            {/* SPONSOR BUTTON */}
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { y: -3 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              onClick={() => openForm("sponsor")}
              className="group inline-flex w-full items-center justify-center gap-2 bg-[#174B89] px-5 py-4 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#102A56] min-[480px]:w-auto sm:px-8 sm:py-5"
            >
              Become a Sponsor

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>

            {/* DELEGATE BUTTON */}
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { y: -3 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              onClick={() => openForm("delegate")}
              className="group inline-flex w-full items-center justify-center gap-2 border border-[#174B89] px-5 py-4 text-xs font-semibold text-[#174B89] transition-all duration-300 hover:bg-[#EFF5FC] min-[480px]:w-auto sm:px-6"
            >
              Apply for Delegate Invitation

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.button>
          </motion.div>

        </div>
      </section>
    </>
  );
}
