'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const socials = [
  {
    label: 'GitHub',
    icon: Github,
    href: 'https://github.com/hussainqureshi',
  },
  {
    label: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/hussainqureshi',
  },
  {
    label: 'X / Twitter',
    icon: Twitter,
    href: 'https://twitter.com/hussainqureshi',
  },
];

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="contact"
      className="bg-black"
      style={{ paddingTop: '96px', paddingBottom: '96px' }}
    >
      <div
        ref={ref}
        className={cn(
          'mx-auto transition-all duration-700',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        )}
        style={{ maxWidth: '1120px', paddingInline: 'clamp(24px, 5vw, 80px)' }}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#86868b]">
          Contact
        </p>

        <h2
          className="mb-6 font-bold text-[#f5f5f7]"
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 4rem)',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          Let&apos;s work together
        </h2>

        <p className="mb-8 max-w-lg text-[#86868b] leading-relaxed">
          I&apos;m open to senior ML engineering roles, research collaborations,
          and consulting engagements. If the problem is interesting, let&apos;s talk.
        </p>

        <a
          href="mailto:hussain@example.com"
          className="text-lg font-medium text-[#f5f5f7] hover:text-[#2997FF] transition-colors duration-200"
        >
          hussain@example.com
        </a>

        {/* Social icons */}
        <div className="mt-8 flex items-center gap-5">
          {socials.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[#86868b] hover:text-[#f5f5f7] transition-colors duration-200"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
