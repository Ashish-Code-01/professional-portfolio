import { FaEnvelope, FaGithub, FaInstagram, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

export const metadata = {
  title: "Contact",
  description:
    "Contact Ashish Vishwakarma about web development projects and opportunities.",
};

const contactLinks = [
  {
    label: "Email",
    value: "ashishvishwakarmasaroj@gmail.com",
    href: "mailto:ashishvishwakarmasaroj@gmail.com",
    Icon: FaEnvelope,
  },
  {
    label: "Phone",
    value: "+91 73859 71824",
    href: "tel:+917385971824",
    Icon: FaPhone,
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-[65vh] bg-[#0e100e] px-5 py-14 text-[#f4f4ef] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
            Contact
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Let’s talk about what’s next.
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/65">
            For project enquiries, collaboration, or opportunities, reach out
            directly. I’ll be glad to hear from you.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {contactLinks.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#181b17] p-5 transition-colors hover:border-[#c8f169]/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#c8f169]/10 text-[#c8f169]">
                <Icon aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm text-white/50">{label}</span>
                <span className="mt-1 block font-medium group-hover:text-[#c8f169]">
                  {value}
                </span>
              </span>
            </a>
          ))}
          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#181b17] p-5 sm:col-span-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#c8f169]/10 text-[#c8f169]">
              <FaMapMarkerAlt aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm text-white/50">Location</span>
              <span className="mt-1 block font-medium">
                Mumbai, Maharashtra, India
              </span>
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="https://github.com/Ashish-Code-01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-[#c8f169]"
          >
            <FaGithub aria-hidden="true" /> GitHub
          </a>
          <a
            href="https://instagram.com/ashish_s_vishw.akarma"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/70 transition-colors hover:text-[#c8f169]"
          >
            <FaInstagram aria-hidden="true" /> Instagram
          </a>
          <a
            href="https://wa.me/917385971824"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#c8f169] px-5 py-3 font-semibold text-[#11140d] transition-colors hover:bg-[#d8f495]"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
