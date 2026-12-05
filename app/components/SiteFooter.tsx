export default function SiteFooter() {
  return (
    <footer className="site-footer border-t border-rule">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 px-6 py-8 font-mono text-xs uppercase tracking-wider text-muted md:px-10">
        <a href="mailto:rajakulendran.nirusan@gmail.com" className="flex min-h-11 items-center hover:text-accent">
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/nirusan-rajakulendran-a4a07226/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/nrajakulendran"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center hover:text-accent"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
