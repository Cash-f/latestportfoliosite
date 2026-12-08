"use client";

import React, { useState, useMemo } from "react";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";

export default function AllProjectsClient({ allProjects = [] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = [
      ...new Set(allProjects.map((p) => p.category).filter(Boolean)),
    ];
    return ["All", ...unique.sort()];
  }, [allProjects]);

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1120px] px-6 pt-16 pb-24">
        <h1 className="text-4xl font-medium tracking-tight">All projects</h1>

        <div className="mt-6 mb-14 flex flex-wrap gap-x-7 border-b border-card-border">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className="cursor-pointer border-b-2 border-transparent py-3 text-neutral-lighter hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="divide-y divide-card-border *:py-12 *:first:pt-0">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-neutral-lighter">No projects in this category.</p>
        )}
      </main>
    </>
  );
}
