import { useEffect, useRef, useState } from 'react';
import { TECH_ICONS } from '../data/techIcons';
import type { TechIcon } from '../data/techIcons';

const ROW_1 = TECH_ICONS.filter((_, i) => i % 2 === 0);
const ROW_2 = TECH_ICONS.filter((_, i) => i % 2 === 1);

// Tripled for seamless scrolling
const tripled = (arr: TechIcon[]) => [...arr, ...arr, ...arr];

function Tile({ icon }: { icon: TechIcon }) {
  return (
    <div
      className="flex shrink-0 flex-col items-center justify-center gap-6 rounded-2xl border border-[#D7E2EA]/15"
      style={{
        width: 420,
        height: 270,
        background: 'linear-gradient(160deg, #161616 0%, #0F0F0F 100%)',
      }}
    >
      <svg viewBox="0 0 24 24" width="104" height="104" fill={icon.color} aria-hidden="true">
        <path d={icon.path} />
      </svg>
      <span className="text-lg font-medium uppercase tracking-[0.2em] text-[#D7E2EA] opacity-80">
        {icon.name}
      </span>
    </div>
  );
}

function Row({ icons, offset }: { icons: TechIcon[]; offset: number }) {
  return (
    <div
      className="flex gap-3"
      style={{ transform: `translateX(${offset}px)`, willChange: 'transform' }}
      aria-hidden="true"
    >
      {tripled(icons).map((icon, i) => (
        <Tile key={`${icon.name}-${i}`} icon={icon} />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col gap-3 overflow-hidden pb-10 pt-24 sm:pt-32 md:pt-40"
      style={{ background: '#0C0C0C' }}
    >
      <p className="sr-only">Tools I work with: {TECH_ICONS.map((i) => i.name).join(', ')}.</p>
      {/* Row 1 moves right on scroll */}
      <Row icons={ROW_1} offset={offset - 200} />
      {/* Row 2 moves left on scroll */}
      <Row icons={ROW_2} offset={-(offset - 200)} />
    </section>
  );
}
