"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects, type Project } from "@/data/profile";

const LINK_ICONS = {
  appstore: SiAppstore,
  playstore: SiGoogleplay,
  web: ExternalLink,
} as const;

export function Projects() {
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);

  return (
    <section id="proyectos" className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Portafolio"
          number="03"
          title="Proyectos destacados"
          description="Una selección de proyectos en producción."
        />

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <div
                aria-hidden
                className="h-1 w-full bg-linear-to-r from-brand-400 via-mint-300 to-peach-300"
              />
              <ProjectGallery
                project={project}
                priority={index === 0}
                onOpen={(i) => setLightbox({ project, index: i })}
              />

              {project.metrics.length > 0 ? (
                <dl className="grid grid-cols-2 gap-px bg-brand-100 sm:grid-cols-3 lg:grid-cols-6 dark:bg-zinc-800">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white px-4 py-4 text-center dark:bg-zinc-900"
                    >
                      <dd className="text-2xl font-bold tracking-tight text-brand-700 dark:text-brand-300">
                        {metric.value}
                      </dd>
                      <dt className="mt-0.5 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                        {metric.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              ) : null}

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <span className="mb-3 inline-flex w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                    {project.kind}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {project.role} · {project.period}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-col lg:col-span-2">
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-500" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {project.links.length > 0 ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.links.map((link) => {
                        const Icon = LINK_ICONS[link.type];
                        return (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-700"
                          >
                            <Icon className="h-4 w-4" />
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {lightbox ? (
          <Lightbox
            project={lightbox.project}
            index={lightbox.index}
            onClose={() => setLightbox(null)}
            onChangeIndex={(i) => setLightbox({ project: lightbox.project, index: i })}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

const arrowClass =
  "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-opacity hover:bg-black/70 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100";

function ProjectGallery({
  project,
  priority = false,
  onOpen,
}: {
  project: Project;
  priority?: boolean;
  onOpen: (index: number) => void;
}) {
  const [active, setActive] = useState(0);

  const goTo = (i: number) => {
    setActive((i + project.images.length) % project.images.length);
  };

  return (
    <div className="group relative aspect-video w-full overflow-hidden bg-zinc-900">
      <button
        type="button"
        onClick={() => onOpen(active)}
        className="relative block h-full w-full cursor-zoom-in"
        aria-label={`Ampliar imagen ${active + 1} de ${project.title}`}
      >
        <Image
          src={project.images[active]}
          alt={`${project.title} — captura ${active + 1}`}
          fill
          priority={priority && active === 0}
          sizes="(min-width: 1024px) 976px, 100vw"
          className="object-cover"
        />
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>

      {project.images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            className={`${arrowClass} left-3`}
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            className={`${arrowClass} right-3`}
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/40 px-2.5 py-1.5">
            {project.images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-4 bg-white" : "w-1.5 bg-white/60"
                }`}
                aria-label={`Ir a imagen ${i + 1}`}
                aria-current={i === active}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function Lightbox({
  project,
  index,
  onClose,
  onChangeIndex,
}: {
  project: Project;
  index: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}) {
  const total = project.images.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChangeIndex((index - 1 + total) % total);
      if (e.key === "ArrowRight") onChangeIndex((index + 1) % total);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [index, total, onClose, onChangeIndex]);

  const navButton =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${project.title}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/92 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        aria-label="Cerrar"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="relative flex h-full max-h-[85vh] w-full max-w-5xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={project.images[index]}
          alt={`${project.title} — captura ${index + 1}`}
          fill
          sizes="90vw"
          className="object-contain"
        />
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index - 1 + total) % total);
            }}
            className={`${navButton} left-4`}
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index + 1) % total);
            }}
            className={`${navButton} right-4`}
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium text-white/70">
            {index + 1} / {total}
          </div>
        </>
      ) : null}
    </motion.div>
  );
}
