
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { X } from "lucide-react";

import PartnershipEnquiry from "./PartnershipEnquiry";
import DelegateRegistration from "./DelegateRegistration";
import SpeakerNomination from "./SpeakerNomination";

type RegistrationType = "sponsor" | "delegate" | "speaker";

interface RegistrationContextType {
  openRegistration: (type: RegistrationType) => void;
  closeRegistration: () => void;
}

const RegistrationContext =
  createContext<RegistrationContextType | null>(null);

export function useRegistrationModal() {
  const context = useContext(RegistrationContext);

  if (!context) {
    throw new Error(
      "useRegistrationModal must be used inside RegistrationModalProvider"
    );
  }

  return context;
}

export default function RegistrationModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeForm, setActiveForm] =
    useState<RegistrationType | null>(null);

  const openRegistration = (type: RegistrationType) => {
    setActiveForm(type);
  };

  const closeRegistration = () => {
    setActiveForm(null);
  };

  useEffect(() => {
    if (!activeForm) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeRegistration();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeForm]);

  const formTitles = {
    sponsor: "Partnership Enquiry",
    delegate: "Delegate Registration",
    speaker: "Speaker Nomination",
  };

  return (
    <RegistrationContext.Provider
      value={{ openRegistration, closeRegistration }}
    >
      {children}

      {activeForm && (
        <div
          className="fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/80 p-3 backdrop-blur-md
            sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeRegistration();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-modal-title"
            className="relative max-h-[90vh] w-full max-w-xl
              overflow-y-auto border border-[#D6B779]/30
              bg-[#07111f] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center
              justify-between border-b border-white/10
              bg-[#07111f] px-2 py-5 sm:px-8">

              {/* <div>
                <p className="text-[9px] font-semibold
                  uppercase tracking-[0.3em] text-[#D6B779]">
                  GLOBAL AI GRCS SUMMIT 2027
                </p>

                <h2
                  id="registration-modal-title"
                  className="mt-2 text-xl font-medium text-white
                    sm:text-2xl"
                >
                  {formTitles[activeForm]}
                </h2>
              </div> */}

              <button
                type="button"
                onClick={closeRegistration}
                aria-label="Close registration form"
                className="flex h-10 w-10 shrink-0 items-center
                  justify-center border border-white/15
                  text-white transition-colors
                  hover:border-[#D6B779]
                  hover:text-[#D6B779]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Selected Registration Form */}
            <div className="px-5 py-7 sm:px-8 sm:py-9">
              {activeForm === "sponsor" && (
                <PartnershipEnquiry />
              )}

              {activeForm === "delegate" && (
                <DelegateRegistration />
              )}

              {activeForm === "speaker" && (
                <SpeakerNomination />
              )}
            </div>
          </div>
        </div>
      )}
    </RegistrationContext.Provider>
  );
}
