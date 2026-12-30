
import Link from "next/link";
import {ArrowUpRight} from "lucide-react"
import Logo from "@/components/layout/Logo";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", href: "/login" },
      { label: "Get Started", href: "/signup" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About Us", href: "/about#about" },
      { label: "Contact", href: "/about#contact" },
      { label: "Help Center", href: "/about#help" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand Section */}
          
<div className="lg:col-span-2">
  <Logo size="footer" />

  <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
    A smarter workspace to organize your projects,
    manage tasks, and turn your ideas into progress.
  </p>

  <div className="mt-8 flex items-center gap-5">
    {/* GitHub */}
    <a
      href="https://github.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-slate-300 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-white hover:text-gray-900 hover:shadow-lg"
    >
      <FaGithub size={22} />
    </a>

    {/* LinkedIn */}
    <a
      href="https://linkedin.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-blue-400 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-[#0A66C2] hover:text-white hover:shadow-lg"
    >
      <FaLinkedin size={22} />
    </a>

    {/* YouTube */}
    <a
      href="https://youtube.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="YouTube"
      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-red-600 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:bg-red-600 hover:text-white hover:shadow-lg"
    >
      <FaYoutube size={22} />
    </a>
  </div>
</div>


          

          {/* Footer Links */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-sm font-semibold text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 text-sm text-slate-400 transition hover:text-blue-400"
                    >
                      {link.label}
                      <ArrowUpRight size={13} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-slate-800 pt-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

          <p className="text-sm text-slate-500">
            © 2026 TaskFlow. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Built with care for better productivity.
          </p>

        </div>
      </div>
    </footer>
  );
}
