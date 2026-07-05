import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCpuChip, HiBars3, HiXMark } from 'react-icons/hi2';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl section-pad flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled ? 'glass py-2.5 px-4 mx-4 md:mx-auto shadow-glass' : ''
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-aurora">
            <HiOutlineCpuChip className="h-5 w-5 text-void" />
            <span className="absolute inset-0 rounded-xl bg-aurora blur-md opacity-60 -z-10 group-hover:opacity-90 transition-opacity" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Commerce<span className="text-gradient">OS</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-ink transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-aurora transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="text-sm text-muted hover:text-ink transition-colors">
            Contact
          </a>
          <a href="#pricing" className="btn-primary !py-2.5 !px-5 !text-xs">
            Start Free
          </a>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiXMark className="h-6 w-6" /> : <HiBars3 className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass mx-4 mt-2 rounded-2xl overflow-hidden"
        >
          <div className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm text-muted hover:text-ink hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="#pricing" onClick={() => setMenuOpen(false)} className="btn-primary mt-2 w-full">
              Start Free
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
