'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { experience } from '@/lib/data/experience';
import { cn } from '@/lib/utils/cn';

export function ExperienceSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="experience"
      className="bg-[#0a0a0a]"
      style={{ paddingTop: '96px', paddingBottom: '96px' }}
    >
      <div
        className="mx-auto"
        style={{ maxWidth: '1120px', paddingInline: 'clamp(24px, 5vw, 80px)' }}
      >
        <div
          ref={headerRef}
          className={cn(
            'mb-12 transition-all duration-700',
            headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#86868b]">
            Experience
          </p>
          <h2
            className="font-bold text-[#f5f5f7]"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Where I&apos;ve worked
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 top-2 bottom-0 w-px bg-[#1e1e1e] hidden sm:block" />

          <div className="flex flex-col gap-0">
            {experience.map((job, i) => (
              <TimelineEntry key={job.company} job={job} index={i} />
            ))}
          </div>
        </div>

        {/* CV link */}
        <div className="mt-10">
          <a
            href="/cv/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#86868b] hover:text-[#2997FF] transition-colors duration-200 inline-flex items-center gap-1"
          >
            Full CV →
          </a>
        </div>
      </div>
    </section>
  );
}

function TimelineEntry({
  job,
  index,
}: {
  job: { company: string; role: string; period: string; achievements: string[] };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div
      ref={ref}
      className={cn(
        'relative sm:pl-12 py-8 border-b border-[#1e1e1e] last:border-0 transition-all duration-700',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Dot */}
      <div className="absolute left-[-4.5px] top-[38px] hidden sm:block h-[9px] w-[9px] rounded-full border-2 border-[#2997FF] bg-black" />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-1 mb-3">
        <div>
          <h3 className="font-semibold text-[#f5f5f7] text-lg">{job.role}</h3>
          <p className="text-sm text-[#86868b]">{job.company}</p>
        </div>
        <p className="text-sm text-[#424245] font-mono md:text-right">{job.period}</p>
      </div>

      <ul className="flex flex-col gap-2">
        {job.achievements.map((achievement, ai) => (
          <li key={ai} className="flex gap-3 text-sm text-[#86868b] leading-relaxed">
            <span className="text-[#2997FF] mt-0.5 shrink-0">—</span>
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
