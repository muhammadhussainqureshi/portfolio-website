'use client';

import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    let t = 0;

    const animate = () => {
      t += 0.003;
      if (blobRef.current) {
        const x = 50 + Math.sin(t) * 8;
        const y = 50 + Math.cos(t * 0.7) * 6;
        blobRef.current.style.transform = `translate(${x - 50}%, ${y - 50}%) scale(${1 + Math.sin(t * 0.5) * 0.04})`;
      }
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-black"
    >
      {/* Gradient blob */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          ref={blobRef}
          className="absolute h-[700px] w-[700px] rounded-full opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at center, #2997FF 0%, #1a1a2e 40%, transparent 70%)',
            filter: 'blur(80px)',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: '1120px', paddingInline: 'clamp(24px, 5vw, 80px)', paddingTop: '80px' }}
      >
        {/* Micro label */}
        <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-[#86868b]">
          AI/ML Engineer · Data Scientist
        </p>

        {/* Name */}
        <h1
          className="mb-8 font-bold leading-none"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            letterSpacing: '-0.04em',
            lineHeight: 0.92,
          }}
        >
          <span className="block text-[#f5f5f7]">Hussain</span>
          <span className="block text-[#2997FF]">Qureshi</span>
        </h1>

        {/* Tagline */}
        <p className="mb-12 max-w-xl text-lg text-[#86868b] leading-relaxed">
          I design and ship machine learning systems — from raw data pipelines
          to deployed models that scale.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <Button as="a" href="#work" variant="primary">
            View Work
          </Button>
          <Button as="a" href="#contact" variant="ghost">
            Get in Touch
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-[clamp(24px,5vw,80px)] flex flex-col items-center gap-2 opacity-30">
          <span className="text-xs text-[#86868b] tracking-widest uppercase">Scroll</span>
          <div className="h-8 w-px bg-[#1e1e1e]" />
        </div>
      </div>
    </section>
  );
}
