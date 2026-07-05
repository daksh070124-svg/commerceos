import { HiOutlineCpuChip } from 'react-icons/hi2';
import { FaLinkedin, FaGithub } from 'react-icons/fa6';
import { HiOutlineEnvelope } from 'react-icons/hi2';

const columns = [
  {
    title: 'Product',
    links: ['Features', 'Dashboard', 'Automation', 'Integrations', 'Pricing'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Blog', 'Case Studies', 'API Reference', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Roadmap'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-line section-pad py-16 mt-20">
      <div className="absolute inset-0 bg-radial-glow opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-aurora">
                <HiOutlineCpuChip className="h-5 w-5 text-void" />
              </span>
              <span className="font-display text-lg font-semibold">
                Commerce<span className="text-gradient">OS</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-muted max-w-xs">
              The AI-native operating system unifying analytics, automation, ERP,
              and CRM for modern commerce teams.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full glass hover:bg-white/10 transition-colors"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full glass hover:bg-white/10 transition-colors"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href="mailto:Daksh070124@gmail.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full glass hover:bg-white/10 transition-colors"
              >
                <HiOutlineEnvelope className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="eyebrow mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted hover:text-ink transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} CommerceOS. All rights reserved. Director — Daksh Malik.
          </p>
          <p className="text-xs text-faint">Built with React, Three.js & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
