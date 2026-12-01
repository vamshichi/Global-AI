
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

const sessionFormats = [
  "Keynote",
  "Panel",
  "Fireside chat",
  "Practitioner case study",
  "Simulation / live demo",
  "Open to recommendation",
];

const agendaThemes = [
  "AI accountability",
  "DPDP and AI",
  "RBI / SEBI / IRDAI regulation",
  "Model risk",
  "GCC governance",
  "AI security",
  "Human oversight",
  "BFSI",
  "Healthcare",
  "Other",
];

const initialForm = {
  nomineeName: "",
  currentTitle: "",
  organisation: "",
  email: "",
  phone: "",
  linkedin: "",
  nominatedBy: "",
  sessionFormat: "",
  agendaTheme: "",
  proposedTopic: "",
  biography: "",
  experience: "",
  profileLink: "",
  consent: false,
};

export default function SpeakerNomination() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const updateField = (
    field: keyof typeof initialForm,
    value: string | boolean
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!form.consent || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/dubai/speaker-nomination", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to submit nomination."
        );
      }

      setSubmitted(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ========================================= */
  /* SUCCESS SCREEN */
  /* ========================================= */

  if (submitted) {
    return (
      <section
        id="speaker-nomination"
        className="
          relative
          isolate
          max-h-[85dvh]
          overflow-y-auto
          overflow-x-hidden
          bg-void
          px-4
          py-16
          sm:px-8
          sm:py-20
        "
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="field-grid absolute inset-0 opacity-30" />

          <div className="
            absolute
            left-1/2
            top-1/2
            h-64
            w-64
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#3E6BFF]/10
            blur-[100px]
            sm:h-[500px]
            sm:w-[500px]
          " />
        </div>

        <div className="relative mx-auto max-w-2xl text-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="
              mx-auto
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              border
              border-[#3E6BFF]/40
              bg-[#3E6BFF]/10
              sm:h-16
              sm:w-16
            "
          >
            <Check className="h-7 w-7 text-[#3E6BFF]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="
              mt-7
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.22em]
              text-[#3E6BFF]
              sm:text-xs
            "
          >
            Nomination received
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="
              mt-4
              text-3xl
              font-medium
              leading-tight
              tracking-tight
              text-ink
              sm:text-4xl
              md:text-5xl
            "
          >
            Thank you for your nomination.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="
              mx-auto
              mt-6
              max-w-xl
              text-sm
              leading-7
              text-ink-dim
              sm:text-base
            "
          >
            The content team will review it and contact the nominee or
            nominator if there is a suitable opportunity.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="
              mx-auto
              mt-5
              max-w-xl
              text-xs
              leading-6
              text-ink-dim/70
            "
          >
            Submission does not guarantee a speaking opportunity.
          </motion.p>

        </div>
      </section>
    );
  }

  /* ========================================= */
  /* MAIN FORM */
  /* ========================================= */

  return (
    <section
      id="speaker-nomination"
      className="
        relative
        isolate
        max-h-[85dvh]
        w-full
        min-w-0
        overflow-y-auto
        overflow-x-hidden
        bg-void
        px-4
        py-8
        sm:px-8
        sm:py-10
        lg:px-12
      "
    >

      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">

        <div className="field-grid absolute inset-0 opacity-30" />

        <div className="
          absolute
          -right-40
          top-20
          h-64
          w-64
          rounded-full
          bg-[#3E6BFF]/8
          blur-[100px]
          sm:h-[400px]
          sm:w-[400px]
        " />

        <div className="
          absolute
          -left-40
          bottom-0
          h-64
          w-64
          rounded-full
          bg-[#3E6BFF]/5
          blur-[100px]
          sm:h-[400px]
          sm:w-[400px]
        " />

      </div>

      <div className="relative mx-auto w-full max-w-3xl min-w-0">

        {/* ================================= */}
        {/* INTRODUCTION */}
        {/* ================================= */}

        <div className="mb-10 sm:mb-12">

          <p className="label-tag text-[10px] sm:text-xs">
            Speaker nomination / speaker interest
          </p>

          <h2 className="
            mt-5
            text-4xl
            font-medium
            leading-[1.05]
            tracking-tight
            text-ink
            sm:text-5xl
            md:text-6xl
          ">
            Bring the
            <br />
            insight to stage.
          </h2>

          {/* <p className="
            mt-5
            max-w-2xl
            text-sm
            leading-7
            text-ink-dim
            sm:mt-6
            sm:text-base
          ">
            Bring regulatory, risk, governance, security or practitioner
            insight to the stage.
          </p>

          <p className="
            mt-3
            max-w-2xl
            text-sm
            leading-6
            text-ink-dim/80
          ">
            Nominate yourself or a leader whose experience can move the AI
            accountability conversation forward.
          </p> */}

          {/* EVENT INFORMATION */}

          {/* <div className="
            mt-7
            flex
            flex-col
            gap-2
            border-t
            border-line
            pt-5
            sm:mt-8
            sm:flex-row
            sm:flex-wrap
            sm:items-center
            sm:gap-x-8
          ">

            <div>
              <p className="
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-ink-dim
                sm:text-xs
              ">
                Global AI GRCS Summit India 2027
              </p>

              <p className="mt-2 text-sm text-ink">
                21 JANUARY 2027
              </p>
            </div>

            <div>
              <p className="
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-ink-dim
                sm:text-xs
              ">
                Location
              </p>

              <p className="mt-2 text-sm text-ink">
                Mumbai, India
              </p>
            </div>

          </div> */}

          {/* SPEAKING NOTE */}

          <div className="
            mt-6
            border-l
            border-[#3E6BFF]/50
            pl-4
            sm:mt-7
            sm:pl-5
          ">

            <p className="
              text-sm
              leading-6
              text-ink-dim
            ">
              We are looking for practitioners and leaders with real-world
              perspectives on governing, securing and responsibly deploying
              AI.
            </p>

          </div>

        </div>

        {/* ================================= */}
        {/* FORM */}
        {/* ================================= */}

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
            w-full
            min-w-0
            border
            border-line
            bg-white/[0.025]
            p-4
            backdrop-blur-xl
            sm:p-6
            md:p-8
          "
        >

          {/* 01 — NOMINEE DETAILS */}

          <FormSection
            number="01"
            title="Nominee details"
          />

          <div className="grid grid-cols-1 gap-5 sm:gap-6">

            <Input
              label="Nominee full name"
              required
              value={form.nomineeName}
              onChange={(value) =>
                updateField("nomineeName", value)
              }
            />

            <Input
              label="Current title"
              required
              value={form.currentTitle}
              onChange={(value) =>
                updateField("currentTitle", value)
              }
            />

            <Input
              label="Organisation"
              required
              value={form.organisation}
              onChange={(value) =>
                updateField("organisation", value)
              }
            />

            <Input
              label="Professional email"
              type="email"
              required
              value={form.email}
              onChange={(value) =>
                updateField("email", value)
              }
            />

            <Input
              label="Phone number"
              type="tel"
              value={form.phone}
              onChange={(value) =>
                updateField("phone", value)
              }
            />

            <Input
              label="LinkedIn profile"
              type="url"
              placeholder="https://linkedin.com/in/..."
              value={form.linkedin}
              onChange={(value) =>
                updateField("linkedin", value)
              }
            />

            <Input
              label="Nominated by"
              helper="Complete if submitting on behalf of someone else."
              value={form.nominatedBy}
              onChange={(value) =>
                updateField("nominatedBy", value)
              }
            />

          </div>

          {/* 02 — SPEAKING OPPORTUNITY */}

          <div className="mt-10 sm:mt-12">

            <FormSection
              number="02"
              title="Speaking opportunity"
            />

            <div className="grid grid-cols-1 gap-5 sm:gap-6">

              <Select
                label="Proposed session format"
                required
                options={sessionFormats}
                value={form.sessionFormat}
                onChange={(value) =>
                  updateField("sessionFormat", value)
                }
              />

              <Select
                label="Relevant agenda theme"
                required
                options={agendaThemes}
                value={form.agendaTheme}
                onChange={(value) =>
                  updateField("agendaTheme", value)
                }
              />

            </div>

          </div>

          {/* 03 — POINT OF VIEW */}

          <div className="mt-10 sm:mt-12">

            <FormSection
              number="03"
              title="Point of view"
            />

            <div className="space-y-6 sm:space-y-7">

              <Textarea
                label="Proposed topic or point of view"
                required
                helper="Share a working title and the key insight the speaker would bring."
                rows={5}
                value={form.proposedTopic}
                onChange={(value) =>
                  updateField("proposedTopic", value)
                }
              />

              <Textarea
                label="Short biography"
                required
                helper="Suggested length: 100–150 words."
                rows={6}
                value={form.biography}
                onChange={(value) =>
                  updateField("biography", value)
                }
              />

              <Textarea
                label="Relevant experience / credentials"
                rows={5}
                value={form.experience}
                onChange={(value) =>
                  updateField("experience", value)
                }
              />

              <Input
                label="Profile or headshot link"
                type="url"
                placeholder="https://..."
                value={form.profileLink}
                onChange={(value) =>
                  updateField("profileLink", value)
                }
              />

            </div>

          </div>

          {/* 04 — CONFIRMATION */}

          <div className="mt-10 sm:mt-12">

            <FormSection
              number="04"
              title="Confirmation"
            />

            <Checkbox
              checked={form.consent}
              onChange={(checked) =>
                updateField("consent", checked)
              }
            >
              I confirm that the nominee may be contacted regarding this
              submission, or that I am submitting my own details.

              <span className="ml-1 text-[#3E6BFF]">*</span>
            </Checkbox>

          </div>

          {/* ================================= */}
          {/* SUBMIT */}
          {/* ================================= */}

          <div className="
            mt-8
            border-t
            border-line
            pt-7
            sm:mt-10
            sm:pt-8
          ">

            {/* ERROR */}

            {errorMessage && (
              <p
                role="alert"
                className="
                  mb-5
                  border
                  border-red-500/30
                  bg-red-500/5
                  p-3
                  text-sm
                  leading-6
                  text-red-400
                "
              >
                {errorMessage}
              </p>
            )}

            {/* BUTTON */}

            <button
              type="submit"
              disabled={!form.consent || isSubmitting}
              className="
                group
                flex
                min-h-[52px]
                w-full
                items-center
                justify-between
                gap-4
                bg-ink
                px-5
                py-4
                text-xs
                font-medium
                uppercase
                tracking-[0.1em]
                text-void
                transition-all
                hover:bg-[#3E6BFF]
                disabled:cursor-not-allowed
                disabled:opacity-40
                sm:text-sm
                sm:tracking-[0.12em]
              "
            >

              <span>
                {isSubmitting
                  ? "Submitting..."
                  : "Submit Speaker Nomination"}
              </span>

              <span className="
                shrink-0
                transition-transform
                group-hover:translate-x-1
              ">
                →
              </span>

            </button>

            <p className="
              mt-4
              max-w-xl
              text-xs
              leading-5
              text-ink-dim
            ">
              Submission does not guarantee a speaking opportunity. The
              content team will review the submission and contact the
              nominee or nominator where there is a suitable opportunity.
            </p>

          </div>

        </motion.form>

      </div>
    </section>
  );
}

/* ============================================= */
/* FORM SECTION */
/* ============================================= */

function FormSection({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="
      mb-6
      flex
      items-center
      gap-3
      border-b
      border-line
      pb-4
      sm:mb-8
      sm:gap-4
    ">

      <span className="
        shrink-0
        text-xs
        font-medium
        tracking-[0.15em]
        text-[#3E6BFF]
      ">
        {number}
      </span>

      <h3 className="
        text-base
        font-medium
        text-ink
        sm:text-lg
      ">
        {title}
      </h3>

    </div>
  );
}

/* ============================================= */
/* INPUT */
/* ============================================= */

function Input({
  label,
  value,
  onChange,
  required = false,
  helper,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  helper?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="w-full min-w-0">

      <label className="
        mb-2
        block
        text-sm
        font-medium
        text-ink
      ">

        {label}

        {required && (
          <span className="ml-1 text-[#3E6BFF]">
            *
          </span>
        )}

      </label>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="
          block
          min-h-[48px]
          w-full
          min-w-0
          border
          border-line
          bg-transparent
          px-3.5
          py-3
          text-base
          text-ink
          outline-none
          placeholder:text-ink-dim/35
          transition
          focus:border-[#3E6BFF]
          sm:px-4
          sm:py-3.5
          sm:text-sm
        "
      />

      {helper && (
        <p className="
          mt-2
          text-xs
          leading-5
          text-ink-dim
        ">
          {helper}
        </p>
      )}

    </div>
  );
}

/* ============================================= */
/* TEXTAREA */
/* ============================================= */

function Textarea({
  label,
  value,
  onChange,
  required = false,
  helper,
  rows = 5,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  helper?: string;
  rows?: number;
}) {
  return (
    <div className="w-full min-w-0">

      <label className="
        mb-2
        block
        text-sm
        font-medium
        text-ink
      ">

        {label}

        {required && (
          <span className="ml-1 text-[#3E6BFF]">
            *
          </span>
        )}

      </label>

      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="
          block
          w-full
          min-w-0
          resize-y
          border
          border-line
          bg-transparent
          px-3.5
          py-3
          text-base
          leading-6
          text-ink
          outline-none
          placeholder:text-ink-dim/35
          transition
          focus:border-[#3E6BFF]
          sm:px-4
          sm:py-3.5
          sm:text-sm
        "
      />

      {helper && (
        <p className="
          mt-2
          text-xs
          leading-5
          text-ink-dim
        ">
          {helper}
        </p>
      )}

    </div>
  );
}

/* ============================================= */
/* SELECT */
/* ============================================= */

function Select({
  label,
  value,
  onChange,
  options,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  required?: boolean;
}) {
  return (
    <div className="w-full min-w-0">

      <label className="
        mb-2
        block
        text-sm
        font-medium
        text-ink
      ">

        {label}

        {required && (
          <span className="ml-1 text-[#3E6BFF]">
            *
          </span>
        )}

      </label>

      <div className="relative w-full">

        <select
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            block
            min-h-[48px]
            w-full
            min-w-0
            appearance-none
            border
            border-line
            bg-[#0b0d12]
            px-3.5
            py-3
            pr-10
            text-base
            text-ink
            outline-none
            transition
            focus:border-[#3E6BFF]
            sm:px-4
            sm:text-sm
          "
        >

          <option
            value=""
            className="bg-[#0b0d12]"
          >
            Select an option
          </option>

          {options.map((option) => (
            <option
              key={option}
              value={option}
              className="bg-[#0b0d12] text-white"
            >
              {option}
            </option>
          ))}

        </select>

        <ChevronDown
          className="
            pointer-events-none
            absolute
            right-4
            top-1/2
            h-4
            w-4
            -translate-y-1/2
            text-ink-dim
          "
        />

      </div>

    </div>
  );
}

/* ============================================= */
/* CHECKBOX */
/* ============================================= */

function Checkbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">

      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`
          mt-0.5
          flex
          h-6
          w-6
          shrink-0
          items-center
          justify-center
          border
          transition
          ${
            checked
              ? "border-[#3E6BFF] bg-[#3E6BFF]"
              : "border-line bg-transparent"
          }
        `}
      >
        {checked && (
          <Check className="h-4 w-4 text-white" />
        )}
      </button>

      <span
        onClick={() => onChange(!checked)}
        className="
          cursor-pointer
          text-sm
          leading-6
          text-ink-dim
        "
      >
        {children}
      </span>

    </div>
  );
}
