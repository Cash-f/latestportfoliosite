// src/components/Features.jsx
import React from "react";
import Link from "next/link";
import ProjectCard from "./ProjectCard";

export default function Features({ className = "", allProjects = [] }) {
  // Prefer projects flagged `featured: true`; fall back to the first 3
  // so the homepage is never empty before you add the flag.
  const flagged = allProjects.filter((p) => p.featured);
  const featuredProjects = (flagged.length ? flagged : allProjects).slice(0, 3);

  return (
    <section id="work" className={className}>
      <h2 className="sr-only">Selected work</h2>

      <div className="divide-y divide-card-border *:py-12 *:first:pt-0">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <p className="mt-14">
        <Link
          href="/all-projects"
          className="text-accent underline underline-offset-4 hover:text-foreground"
        >
          All projects
        </Link>
      </p>
    </section>
  );
}
