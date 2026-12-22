import { Github, Linkedin, MapPin } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Ansona-001', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ansonaa', icon: Linkedin },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="flex flex-col items-center gap-10 px-5 py-20 sm:gap-12 sm:px-8 sm:py-24 md:gap-14 md:px-10 md:py-32"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Let&apos;s talk
        </h2>
      </FadeIn>

      <FadeIn delay={0.1} y={20}>
        <p
          className="max-w-[480px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        >
          Have a role or project in mind, or just want to connect? My inbox is always open.
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <ContactButton />
      </FadeIn>

      <FadeIn delay={0.3}>
        <div
          className="flex flex-col items-center gap-3 text-[#D7E2EA] opacity-70 sm:flex-row sm:gap-8"
          style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.1rem)' }}
        >
          <span className="flex items-center gap-2">
            <MapPin size={18} strokeWidth={1.75} />
            Dubai, UAE
          </span>
          <a
            href="mailto:ansonarose@gmail.com"
            className="transition-opacity duration-200 hover:opacity-70"
          >
            ansonarose@gmail.com
          </a>
          <a
            href="tel:+971501945770"
            className="transition-opacity duration-200 hover:opacity-70"
          >
            +971 50 194 5770
          </a>
        </div>
      </FadeIn>

      <FadeIn delay={0.4}>
        <div className="flex items-center gap-6">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
            >
              <Icon size={22} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
