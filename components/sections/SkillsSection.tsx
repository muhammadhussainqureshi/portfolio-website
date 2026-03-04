'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Tag } from '@/components/ui/Tag';
import { skills } from '@/lib/data/skills';
import { cn } from '@/lib/utils/cn';

export function SkillsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="skills"
      className="bg-black"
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
            Skills & Tooling
          </p>
          <h2
            className="font-bold text-[#f5f5f7]"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            The stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skills.map((group, groupIdx) => (
            <SkillGroup key={group.category} group={group} index={groupIdx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroup({
  group,
  index,
}: {
  group: { category: string; skills: string[] };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#424245]">
        {group.category}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </div>
    </div>
  );
}
