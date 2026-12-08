"use client";

import React, { useState } from "react";

const email = "ashfarmerch@gmail.com";

const links = [
  {
    href: "https://www.linkedin.com/in/charlie-ash-farmer-3b1a71173",
    label: "LinkedIn",
  },
  { href: "https://github.com/Cash-f", label: "GitHub" },
  {
    href: "https://www.artstation.com/charlieash-farmer",
    label: "ArtStation",
  },
];

const linkClass =
  "text-accent underline underline-offset-4 hover:text-foreground";

const Contact = ({ className = "" }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still on screen to select.
    }
  };

  return (
    <section id="contact" className={className}>
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-4">
        I’m looking for technical art roles and freelance work.
      </p>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <a href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer text-sm text-neutral-lighter hover:text-foreground"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
        </button>
      </p>

      <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <footer className="mt-16 text-sm text-neutral-lighter">
        © {new Date().getFullYear()} Charlie Ash-Farmer
      </footer>
    </section>
  );
};

export default Contact;
