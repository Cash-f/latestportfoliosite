"use client";

import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function HomeClientWrapper({ allProjects = [] }) {
  return (
    <main>
      <Header />

      <div className="mx-auto max-w-[1120px] px-6">
        <Hero className="py-20" />

        <Features className="scroll-mt-24 pb-24" allProjects={allProjects} />

        <About className="scroll-mt-24 border-t border-card-border py-14" />

        <Contact className="scroll-mt-24 border-t border-card-border py-14" />
      </div>
    </main>
  );
}
