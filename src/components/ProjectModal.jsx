"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import ModelViewer from "./ModelViewer";
import CodeBlock from "./CodeBlock";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const ProjectModal = ({ project, onClose, isOpen }) => {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastFocused = useRef(null);

  // Lock page scroll while open. The page scrolls inside #scroll-root (see
  // layout.js), so that is what must be locked; body/html are kept as a fallback.
  useEffect(() => {
    if (!isOpen) return;
    const targets = [
      document.getElementById("scroll-root"),
      document.documentElement,
      document.body,
    ].filter(Boolean);
    const previous = targets.map((el) => el.style.overflow);
    targets.forEach((el) => {
      el.style.overflow = "hidden";
    });
    return () => {
      targets.forEach((el, i) => {
        el.style.overflow = previous[i];
      });
    };
  }, [isOpen]);

  // Move focus into the dialog on open, return it to the card on close.
  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement;
    const t = setTimeout(() => closeBtnRef.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      lastFocused.current?.focus?.();
    };
  }, [isOpen]);

  // Escape to close + keep Tab focus inside the dialog.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = dialogRef.current.querySelectorAll(FOCUSABLE);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const images = [
    { url: project.image2Url, caption: project.image2Subtitle },
    { url: project.image3Url, caption: project.image3Subtitle },
  ].filter((image) => image.url);

  const heading = "mt-10 mb-3 text-xl font-bold";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-background"
    >
      <div className="mx-auto max-w-3xl px-6 pt-6 pb-24">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="cursor-pointer py-3 text-accent underline underline-offset-4"
        >
          Back to projects
        </button>

        <h2
          id="project-modal-title"
          className="mt-8 text-4xl font-medium tracking-tight"
        >
          {project.title}
        </h2>
        {project.tech?.length > 0 && (
          <p className="mt-3 text-neutral-lighter">{project.tech.join(", ")}</p>
        )}

        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt={project.title}
            width={800}
            height={450}
            className="mt-8 h-auto w-full"
          />
        )}

        <div className="leading-relaxed">
          {project.longDescription && (
            <p className="mt-8 whitespace-pre-line">
              {project.longDescription}
            </p>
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

          {project.features?.length > 0 && (
            <>
              <h3 className={heading}>Features</h3>
              {Array.isArray(project.features) ? (
                <ul className="list-disc space-y-1 pl-5">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              ) : (
                <p className="whitespace-pre-line">{project.features}</p>
              )}
            </>
          )}

          {project.challenges && (
            <>
              <h3 className={heading}>Problems and fixes</h3>
              <p className="whitespace-pre-line">{project.challenges}</p>
            </>
          )}
        </div>

        {project.modelUrl && (
          <>
            <h3 className={heading}>3D model</h3>
            <ModelViewer modelUrl={project.modelUrl} />
          </>
        )}

        {project.codeSnippets && (
          <>
            <h3 className={heading}>Code</h3>
            <CodeBlock snippets={project.codeSnippets} />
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
                className="text-accent underline underline-offset-4"
              >
                {link.text || "View project"}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectModal;
