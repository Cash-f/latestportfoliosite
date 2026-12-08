import React from "react";
import Image from "next/image";
import Link from "next/link";

// A row when there is room, stacked when the column is narrow.
const ProjectCard = ({ project }) => {
  // Uses shortDescription if there is one, otherwise the first sentence of the long one.
  const summary =
    project.shortDescription ||
    project.longDescription?.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ||
    project.longDescription;

  return (
    <article className="group relative flex flex-wrap items-start gap-x-10 gap-y-4">
      <div className="min-w-0 flex-[3_1_440px]">
        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt=""
            width={800}
            height={450}
            className="aspect-video w-full object-cover"
          />
        )}
      </div>

      <div className="flex-[2_1_240px]">
        <h3 className="text-2xl font-bold leading-tight">
          {/* The ::after stretches the click area over the whole row */}
          <Link
            href={`/projects/${project.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline focus-visible:underline"
          >
            {project.title}
          </Link>
        </h3>
        {summary && <p className="mt-3 line-clamp-3">{summary}</p>}
        {project.tech?.length > 0 && (
          <p className="mt-3 text-sm text-neutral-lighter">
            {project.tech.join(", ")}
          </p>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
