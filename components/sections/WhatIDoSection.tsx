'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

const services = [
  {
    title: 'LLM Systems',
    description:
      'Fine-tuning, RLHF, RAG pipelines, and production inference. I build language model systems that are fast, reliable, and grounded — not just impressive demos.',
  },
  {
    title: 'Computer Vision',
    description:
      'Detection, segmentation, and classification pipelines from data annotation to edge deployment. Shipped across medical imaging, manufacturing, and autonomous systems.',
  },
  {
    title: 'Data Engineering',
    description:
      'Streaming and batch architectures at scale. Event-driven pipelines, lakehouses, and transformation layers that ML systems can actually depend on.',
  },
  {
    title: 'Research & MLOps',
    description:
      'Paper reproduction, experiment tracking, model registries, and deployment gating. The infrastructure that makes research reproducible and production reliable.',
  },
];

function ServiceBlock({
  title,
  description,
  index,
}: {
  title: string;
  description: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div
      ref={ref}
      className={cn(
        'grid grid-cols-1 md:grid-cols-2 items-start gap-6 py-10 border-b border-[#1e1e1e] transition-all duration-700',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <h3
        className="font-bold text-[#f5f5f7]"
        style={{
          fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
        }}
      >
        {title}
      </h3>
      <p className="text-[#86868b] leading-relaxed text-base pt-1">{description}</p>
    </div>
  );
}

export function WhatIDoSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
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
            'mb-4 transition-all duration-700',
            headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#86868b]">
            What I do
          </p>
          <h2
            className="font-bold text-[#f5f5f7]"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Here&apos;s what I{' '}
            <span className="text-[#2997FF]">actually build</span>
            <br />
            all day
          </h2>
        </div>

        <div className="mt-12">
          {services.map((service, i) => (
            <ServiceBlock
              key={service.title}
              title={service.title}
              description={service.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
