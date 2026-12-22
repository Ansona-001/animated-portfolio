import { useEffect, useRef, useState } from 'react';

// Screenshots of seeyouthere.at, sorted by file name so the order is stable.
const shots = import.meta.glob('../assets/marquee/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
const IMAGES = Object.keys(shots)
  .sort()
  .map((k) => shots[k]);

const ROW_1 = IMAGES.filter((_, i) => i % 2 === 0);
const ROW_2 = IMAGES.filter((_, i) => i % 2 === 1);

// Tripled for seamless scrolling
const tripled = (arr: string[]) => [...arr, ...arr, ...arr];

function Row({ images, offset }: { images: string[]; offset: number }) {
  return (
    <div className="flex gap-3" style={{ transform: `translateX(${offset}px)`, willChange: 'transform' }}>
      {tripled(images).map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          loading="lazy"
          className="shrink-0 rounded-2xl object-cover"
          style={{ width: 420, height: 270 }}
        />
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
      {/* Row 1 moves right on scroll */}
      <Row images={ROW_1} offset={offset - 200} />
      {/* Row 2 moves left on scroll */}
      <Row images={ROW_2} offset={-(offset - 200)} />
    </section>
  );
}
