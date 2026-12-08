import React from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const linkClass =
  "py-2 text-[15px] font-medium text-neutral-lighter underline-offset-8 hover:text-foreground hover:underline";

const Header = () => {
  return (
    <header className="mx-auto max-w-[1120px] px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-b border-card-border py-5">
        <Link href="/" className="py-2 font-bold">
          Charlie Ash-Farmer
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap gap-x-7">
          <Link href="/#work" className={linkClass}>
            Work
          </Link>
          <Link href="/#about" className={linkClass}>
            About
          </Link>
          <Link href="/#contact" className={linkClass}>
            Contact
          </Link>
          <a
            href="/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            CV
          </a>
          <ThemeToggle className={`${linkClass} cursor-pointer`} />
        </nav>
      </div>
    </header>
  );
};

export default Header;
