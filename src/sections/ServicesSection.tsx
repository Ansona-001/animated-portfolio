import FadeIn from '../components/FadeIn';

const SERVICES = [
  {
    number: '01',
    name: 'Frontend Development',
    description:
      'Building scalable, high-performance interfaces with React.js, Next.js, TypeScript, and JavaScript (ES6+), translating Figma designs into pixel-perfect, cross-browser experiences.',
  },
  {
    number: '02',
    name: 'Backend & APIs',
    description:
      'Designing and building RESTful APIs in Python with FastAPI, plus Node.js, keeping data flow and UI behavior consistent across the stack.',
  },
  {
    number: '03',
    name: 'Performance Optimization',
    description:
      'Improving rendering performance and app speed through efficient state management (Zustand/Redux), code splitting, lazy loading, and eliminating unnecessary re-renders.',
  },
  {
    number: '04',
    name: 'Testing & Quality',
    description:
      'Writing integration and component tests with Vitest and end-to-end tests with Cypress to catch issues before they reach production.',
  },
  {
    number: '05',
    name: 'DevOps & Tooling',
    description:
      'Supporting CI/CD pipelines and Docker-based deployments, working with Git and cloud environments to ship reliable releases.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="skills"
      className="rounded-t-[40px] px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
      style={{ background: '#FFFFFF' }}
    >
      <FadeIn>
        <h2
          className="mb-16 text-center font-black uppercase sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#0C0C0C' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1}>
            <div
              className="flex items-start gap-4 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12"
              style={{
                borderTop: i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
              }}
            >
              <span
                className="font-black leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)', color: '#0C0C0C' }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-2 sm:gap-3" style={{ color: '#0C0C0C' }}>
                <h3
                  className="font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
