import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { fetchProjects } from "@/lib/contentful";

export const revalidate = 60;

const linkClass =
  "text-accent underline underline-offset-4 hover:text-foreground";
const heading = "mt-10 mb-3 text-xl font-bold";

const findProject = async (params) => {
  const { slug } = await params;
  const projects = await fetchProjects();
  return projects.find((project) => project.slug === slug);
};

export async function generateStaticParams() {
  const projects = await fetchProjects();
  return projects.map(({ slug }) => ({ slug }));
}

// Page title and link preview for each project
export async function generateMetadata({ params }) {
  const project = await findProject(params);
  if (!project) return {};

  const title = `${project.title}, Charlie Ash-Farmer`;
  const description = project.shortDescription || undefined;
  const images = project.imageUrl.startsWith("https:")
    ? [project.imageUrl]
    : undefined;

  return { title, description, openGraph: { title, description, images } };
}

export default async function ProjectPage({ params }) {
  const project = await findProject(params);
  if (!project) notFound();

  const images = [
    { url: project.image2Url, caption: project.image2Subtitle },
    { url: project.image3Url, caption: project.image3Subtitle },
  ].filter((image) => image.url);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 pt-10 pb-24 leading-relaxed">
        <Link href="/all-projects" className={linkClass}>
          All projects
        </Link>

        <h1 className="mt-8 text-4xl font-medium leading-tight tracking-tight">
          {project.title}
        </h1>
        {project.tech.length > 0 && (
          <p className="mt-3 text-neutral-lighter">{project.tech.join(", ")}</p>
        )}

        <Image
          src={project.imageUrl}
          alt={project.title}
          width={800}
          height={450}
          priority
          className="mt-8 h-auto w-full"
        />

        {project.longDescription && (
          <p className="mt-8 whitespace-pre-line">{project.longDescription}</p>
        )}

        {images.map((image) => (
          <figure key={image.url} className="mt-8">
            <Image
              src={image.url}
              alt={image.caption || `${project.title} detail`}
              width={800}
              height={450}
              className="h-auto w-full"
            />
            {image.caption && (
              <figcaption className="mt-2 text-sm text-neutral-lighter">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}

        {project.features.length > 0 && (
          <>
            <h2 className={heading}>Features</h2>
            <ul className="list-disc space-y-1 pl-5">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        )}

        {project.challenges && (
          <>
            <h2 className={heading}>Problems and fixes</h2>
            <p className="whitespace-pre-line">{project.challenges}</p>
          </>
        )}

        {project.links?.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-6">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {link.text || "View project"}
              </a>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
