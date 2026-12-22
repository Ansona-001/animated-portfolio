import { Github, Linkedin, Mail } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Ansona-001', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ansonaa', icon: Linkedin },
  { label: 'Email', href: 'mailto:ansonarose@gmail.com', icon: Mail },
];

export default function FooterSection() {
  return (
    <footer
      className="flex flex-col items-center gap-6 px-6 py-12 sm:flex-row sm:justify-between sm:px-10"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn delay={0} y={20}>
        <p className="text-xs uppercase tracking-wider text-[#D7E2EA] opacity-50 sm:text-sm">
          © {new Date().getFullYear()} Ansona Andrews
        </p>
      </FadeIn>
      <FadeIn delay={0.1} y={20}>
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={label}
              className="text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
            >
              <Icon size={20} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </FadeIn>
    </footer>
  );
}
