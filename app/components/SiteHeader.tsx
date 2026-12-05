import Link from "next/link";
import ShellIcon from "./ShellIcon";

// Links show only for pages that exist. Add About and Subscribe as they ship.
const links = [
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
];

export default function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-10 border-b border-rule bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-4 md:px-8">
        <Link
          href="/"
          aria-label="Home"
          className="flex size-11 items-center justify-center text-ink transition-colors hover:text-accent"
        >
          <ShellIcon className="size-7" />
        </Link>
        <ul className="flex items-center gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex min-h-11 items-center px-2 text-sm font-normal transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
