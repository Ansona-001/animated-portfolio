import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

import homeShot from '../assets/seeyouthere/home.webp';
import designsShot from '../assets/seeyouthere/designs.webp';
import designShot from '../assets/seeyouthere/design.webp';

interface Project {
  number: string;
  category: string;
  name: string;
  href?: string;
  description: string;
  stack: string[];
  col1: [string, string];
  col2: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Personal · Full stack',
    name: 'See You There',
    href: 'https://seeyouthere.at',
    description:
      'An invitation and RSVP platform. Hosts pick a designed template for a wedding, birthday, baby celebration or party, add the details, and share one link. Guests reply from their phone and every answer lands in one guest list. Hosts can also run larger events with registration, QR entry passes and check-in, with free designs and one-off paid premium ones.',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Go',
      'PostgreSQL',
      'Valkey',
      'Docker',
      'nginx',
      'Cloudflare R2',
    ],
    col1: [designsShot, designShot],
    col2: homeShot,
  },
];

const IMG_RADIUS = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

interface CardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, total, progress }: CardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="sticky top-24 h-[92vh] min-h-[620px] md:top-32" style={{ position: 'sticky' }}>
      <motion.div
        className="relative flex h-full flex-col gap-4 overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] p-4 sm:gap-6 sm:rounded-[50px] sm:p-6 md:gap-8 md:rounded-[60px] md:p-8"
        style={{
          background: '#0C0C0C',
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
        }}
      >
        {/* Top row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-10">
            <span
              className="hero-heading font-black leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col">
              <span
                className="font-light uppercase tracking-wider text-[#D7E2EA] opacity-60"
                style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.1rem)' }}
              >
                {project.category}
              </span>
              <span
                className="font-medium uppercase text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {project.name}
              </span>
            </div>
          </div>
          <div className="hidden sm:block">
            <LiveProjectButton href={project.href} />
          </div>
        </div>

        {/* Description and stack */}
        <div className="flex flex-col gap-4">
          <p
            className="max-w-3xl font-light leading-relaxed text-[#D7E2EA] opacity-80"
            style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
          >
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[#D7E2EA]/40 px-3 py-1 text-xs font-light uppercase tracking-wider text-[#D7E2EA] sm:text-sm"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Image grid */}
        <div className="flex min-h-0 flex-1 gap-3 sm:gap-4 md:gap-5">
          <div className="flex h-full w-[40%] flex-col gap-3 sm:gap-4 md:gap-5">
            <img
              src={project.col1[0]}
              alt="See You There design gallery"
              loading="lazy"
              className={`min-h-0 w-full flex-[2] object-cover ${IMG_RADIUS}`}
            />
            <img
              src={project.col1[1]}
              alt="A See You There invitation design page"
              loading="lazy"
              className={`min-h-0 w-full flex-[3] object-cover ${IMG_RADIUS}`}
            />
          </div>
          <div className="h-full w-[60%]">
            <img
              src={project.col2}
              alt="See You There home page"
              loading="lazy"
              className={`h-full w-full object-cover ${IMG_RADIUS}`}
            />
          </div>
        </div>

        {/* Mobile button placement */}
        <div className="flex justify-center sm:hidden">
          <LiveProjectButton href={project.href} />
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-7xl">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
