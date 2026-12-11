"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Portfolio", href: "/portfolio" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
];

function HeaderLink({
  name,
  href,
  current,
}: {
  name: string;
  href: string;
  current: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="group relative inline-block py-1 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:text-accent"
    >
      {name}
      <span
        className={`absolute -bottom-0.5 left-0 h-0.5 w-full origin-center bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100 ${current ? "scale-x-100" : "scale-x-0"}`}
      />
    </Link>
  );
}

// The header stays mounted between pages, so switching between the tall home
// layout and the compact one animates. Both parts must share the same timing.
const resize = "duration-500 ease-in-out";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={`mx-auto flex w-[88%] max-w-[1115px] flex-col items-center text-text transition-[gap,padding] ${resize} ${
        isHome
          ? "gap-[clamp(20px,5vw,64px)] py-[clamp(32px,6.5vw,80px)]"
          : "gap-[clamp(14px,2vw,24px)] py-[clamp(24px,2.6vw,32px)]"
      }`}
    >
      <Link
        href="/"
        className={`leading-none font-medium tracking-[-0.04em] whitespace-nowrap transition-[font-size] ${resize} ${
          isHome
            ? "text-[clamp(36px,6.5vw,80px)]"
            : "text-[clamp(30px,4.5vw,56px)]"
        }`}
      >
        Yelam Lawoti
        <span aria-hidden="true" className="text-accent">
          .
        </span>
      </Link>
      <nav
        aria-label="Primary navigation"
        className="flex gap-[clamp(28px,4vw,48px)] text-[clamp(15px,1.6vw,19px)] font-light tracking-[-0.02em]"
      >
        {links.map((link) => (
          <HeaderLink
            key={link.href}
            {...link}
            current={pathname === link.href}
          />
        ))}
      </nav>
    </header>
  );
}
