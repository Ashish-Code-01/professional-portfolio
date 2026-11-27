import Link from "next/link";
import { FaGithub, FaInstagram } from "react-icons/fa";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/project", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0e100e] text-white/65">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-semibold tracking-tight text-white">
            Ashish<span className="text-[#c8f169]">.</span>
          </Link>
          <p className="mt-2 text-sm">Full-stack developer · Mumbai, India</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="transition-colors hover:text-[#c8f169]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Ashish-Code-01"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="transition-colors hover:text-[#c8f169]"
          >
            <FaGithub size={20} aria-hidden="true" />
          </a>
          <a
            href="https://instagram.com/ashish_s_vishw.akarma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile (opens in a new tab)"
            className="transition-colors hover:text-[#c8f169]"
          >
            <FaInstagram size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/45">
        © {new Date().getFullYear()} Ashish Vishwakarma
      </div>
    </footer>
  );
}
