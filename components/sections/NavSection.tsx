'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils/cn';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function NavSection() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-[60px] transition-all duration-200',
        'bg-black/85 backdrop-blur-[20px]',
        scrolled && 'border-b border-[#1e1e1e]'
      )}
    >
      <div
        className="mx-auto flex h-full items-center justify-between"
        style={{ maxWidth: '1120px', paddingInline: 'clamp(24px, 5vw, 80px)' }}
      >
        {/* Logo */}
        <a
          href="#"
          className="text-xs font-semibold tracking-widest text-[#f5f5f7] uppercase hover:text-[#2997FF] transition-colors duration-200"
        >
          Hussain Qureshi
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href.slice(1) ? 'page' : undefined}
              className={cn(
                'text-sm font-medium transition-colors duration-200',
                active === href.slice(1)
                  ? 'text-[#f5f5f7]'
                  : 'text-[#86868b] hover:text-[#f5f5f7]'
              )}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={cn(
              'block h-px w-5 bg-[#f5f5f7] transition-all duration-200',
              menuOpen && 'translate-y-[7px] rotate-45'
            )}
          />
          <span
            className={cn(
              'block h-px w-5 bg-[#f5f5f7] transition-all duration-200',
              menuOpen && 'opacity-0'
            )}
          />
          <span
            className={cn(
              'block h-px w-5 bg-[#f5f5f7] transition-all duration-200',
              menuOpen && '-translate-y-[7px] -rotate-45'
            )}
          />
        </button>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-black z-40 flex flex-col gap-8 p-8">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-semibold text-[#f5f5f7] hover:text-[#2997FF] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
