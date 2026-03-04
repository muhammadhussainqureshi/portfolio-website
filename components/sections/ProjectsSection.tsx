'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Github, ExternalLink, FileText } from 'lucide-react';
import { Tag } from '@/components/ui/Tag';
import { projects, type Project } from '@/lib/data/projects';
import { cn } from '@/lib/utils/cn';

function ProjectLinks({ links }: { links: Project['links'] }) {
  return (
    <div className="flex items-center gap-3 mt-4">
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository"
          className="text-[#424245] hover:text-[#f5f5f7] transition-colors duration-200"
        >
          <Github size={16} />
        </a>
      )}
      {links.live && (
        <a
          href={links.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Live demo"
          className="text-[#424245] hover:text-[#f5f5f7] transition-colors duration-200"
        >
          <ExternalLink size={16} />
        </a>
      )}
      {links.paper && (
        <a
          href={links.paper}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Paper"
          className="text-[#424245] hover:text-[#f5f5f7] transition-colors duration-200"
        >
          <FileText size={16} />
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-[12px] border border-[#1e1e1e] bg-[#0f0f0f] p-8 transition-all duration-700',
        'hover:shadow-[0_4px_24px_rgba(255,255,255,0.04)] hover:-translate-y-0.5',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#2997FF]">
            Featured
          </span>
          <h3
            className="mt-1 font-semibold text-[#f5f5f7]"
            style={{ fontSize: '1.5rem', letterSpacing: '-0.02em' }}
          >
            {project.name}
          </h3>
        </div>
        <ProjectLinks links={project.links} />
      </div>
      <p className="text-[#86868b] leading-relaxed mb-6 max-w-2xl">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <p className="text-sm font-medium text-[#f5f5f7]">{project.outcome}</p>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col rounded-[12px] border border-[#1e1e1e] bg-[#0f0f0f] p-6 transition-all duration-700',
        'hover:shadow-[0_4px_24px_rgba(255,255,255,0.04)] hover:-translate-y-0.5',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-[#f5f5f7] text-lg">{project.name}</h3>
        <ProjectLinks links={project.links} />
      </div>
      <p className="text-sm text-[#86868b] leading-relaxed flex-1 mb-4">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <p className="text-xs font-medium text-[#f5f5f7] mt-auto">{project.outcome}</p>
    </div>
  );
}

export function ProjectsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' });

  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="work"
      className="bg-[#0a0a0a]"
      style={{ paddingTop: '96px', paddingBottom: '96px' }}
    >
      <div
        className="mx-auto"
        style={{ maxWidth: '1120px', paddingInline: 'clamp(24px, 5vw, 80px)' }}
      >
        {/* Header */}
        <div
          ref={headerRef}
          className={cn(
            'mb-12 transition-all duration-700',
            headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#86868b]">
            Selected Work
          </p>
          <h2
            className="font-bold text-[#f5f5f7]"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Things I&apos;ve built
          </h2>
        </div>

        {/* Featured */}
        <div className="mb-6">
          <FeaturedCard project={featured} />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View all */}
        <div className="mt-10 text-center">
          <a
            href="https://github.com/hussainqureshi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#86868b] hover:text-[#2997FF] transition-colors duration-200 inline-flex items-center gap-1.5"
          >
            View all on GitHub
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
