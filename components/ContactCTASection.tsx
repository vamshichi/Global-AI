
import Image from "next/image";

export default function ContactCTASection() {
  const contacts = [
    {
      title: "Sponsorship Opportunities",
      name: "Nishanth Kutty",
      email: "n.kutty@globalbusinesssummits.com",
    },
    {
      title: "Speaking Opportunities",
      name: "Shekar",
      email: "shekar@globalbusinesssummits.com",
    },
    {
      title: "Delegate Invitations",
      name: "Anitha K",
      email: "anitha@globalbusinesssummits.com",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">

        {/* Event Heading */}
        <div className="mb-16 text-center">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Join Us · AI GRCS Summit India 2027
          </span>

          <h2 className="mt-8 text-4xl font-extrabold leading-tight text-[#123568] md:text-6xl">
            The Future Will Be
            <span className="block text-blue-600">
              AI-Powered.
            </span>
          </h2>

          <p className="mt-5 text-xl font-medium text-slate-600 md:text-2xl">
            But will it be trusted?
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-slate-600">
            <span>21 January 2027</span>
            <span className="text-blue-500">•</span>
            <span>Thursday</span>
            <span className="text-blue-500">•</span>
            <span>Radisson Blu Mumbai International Airport</span>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mb-12 text-center">
          <h3 className="text-2xl font-bold text-[#123568] md:text-3xl">
            Ready to Own the Trust Layer?
          </h3>

          <p className="mt-3 text-base text-slate-500">
            Connect with our team to explore your opportunities.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {contacts.map((contact) => (
            <div
              key={contact.title}
              className="group rounded-2xl border border-blue-100 bg-white p-8 shadow-[0_8px_30px_rgba(18,53,104,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_15px_40px_rgba(18,53,104,0.12)]"
            >
              <div className="mb-6 h-1 w-12 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-20" />

              <p className="mb-5 text-xs font-bold uppercase tracking-wider text-blue-600">
                {contact.title}
              </p>

              <h4 className="text-xl font-bold text-[#123568]">
                {contact.name}
              </h4>

              <a
                href={`mailto:${contact.email}`}
                className="mt-4 block break-all text-sm leading-relaxed text-slate-500 transition-colors hover:text-blue-600"
              >
                {contact.email}
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition-all hover:gap-4"
              >
                Get in touch <span>→</span>
              </a>
            </div>
          ))}
        </div>

        {/* Phone Contact */}
        <div className="mt-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            For Enquiries & Assistance
          </p>

          <a
            href="tel:+917676557286"
            className="mt-3 inline-flex items-center gap-2 text-lg font-bold text-[#123568] transition-colors hover:text-blue-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 3.18 2 2 0 0 1 4.11 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.07 8.93a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68a2 2 0 0 1 1.72 2.06z" />
            </svg>
            +91 76765 57286
          </a>
        </div>

        {/* Organiser Footer */}
        <div className="mt-20 border-t border-slate-200 pt-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Event Organised By
          </p>

          <div className="mt-6 flex w-full justify-center">
            <Image
              src="/gbs-logo.png"
              alt="Global Business Summits Group"
              width={200}
              height={100}
              className="h-auto w-[180px] object-contain md:w-[200px]"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}
