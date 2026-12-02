"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/profile";

export function Experience() {
  return (
    <section
      id="experiencia"
      className="border-y border-brand-100/70 bg-white/50 py-24 dark:border-zinc-800/70 dark:bg-zinc-900/30"
    >
      <Container>
        <SectionHeading
          eyebrow="Trayectoria"
          number="02"
          title="Experiencia profesional"
          description="Historial laboral y principales responsabilidades en cada rol."
        />

        <ol className="relative space-y-8 border-l border-brand-200 pl-8 dark:border-zinc-800">
          {experience.map((job, index) => (
            <motion.li
              key={`${job.company}-${index}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative"
            >
              <span
                aria-hidden
                className="absolute -left-[2.6rem] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand-300 bg-white dark:border-brand-500/60 dark:bg-zinc-950"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              </span>

              <div className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-brand-200 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-brand-500/30">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                        {job.role}
                      </h3>
                      <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-zinc-500 sm:text-right dark:text-zinc-400">
                    <p className="font-medium">{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {job.summary}
                </p>

                <ul className="space-y-2">
                  {job.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800 ring-1 ring-inset ring-brand-100 dark:bg-brand-500/10 dark:text-brand-200 dark:ring-brand-500/20"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
