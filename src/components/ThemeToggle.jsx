"use client";

import React from "react";

export default function ThemeToggle({ className = "" }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button type="button" onClick={toggle} className={className}>
      <span className="[[data-theme=dark]_&]:hidden">Dark mode</span>
      <span className="hidden [[data-theme=dark]_&]:inline">Light mode</span>
    </button>
  );
}
