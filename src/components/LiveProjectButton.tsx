interface Props {
  href?: string;
}

/** Links to the live project. Renders nothing when a project has no public URL. */
export default function LiveProjectButton({ href }: Props) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block whitespace-nowrap rounded-full border-2 border-[#D7E2EA] bg-transparent px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base"
      style={{ fontFamily: "'Kanit', sans-serif" }}
    >
      Live Project
    </a>
  );
}
