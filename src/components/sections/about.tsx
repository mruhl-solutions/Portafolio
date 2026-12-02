"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Award, Code, ExternalLink, GraduationCap, Server, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { education, profile, skillGroups } from "@/data/profile";

type GroupStyle = {
  icon: ComponentType<{ className?: string }>;
  iconBox: string;
  chip: string;
};

const GROUP_STYLES: Record<(typeof skillGroups)[number]["icon"], GroupStyle> = {
  backend: {
    icon: Server,
    iconBox: "bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300",
    chip: "bg-brand-50 text-brand-800 ring-brand-100 dark:bg-brand-500/10 dark:text-brand-200 dark:ring-brand-500/20",
  },
  frontend: {
    icon: Code,
    iconBox: "bg-mint-100 text-mint-700 dark:bg-mint-500/15 dark:text-mint-300",
    chip: "bg-mint-100/60 text-mint-700 ring-mint-100 dark:bg-mint-500/10 dark:text-mint-300 dark:ring-mint-500/20",
  },
  tools: {
    icon: Wrench,
    iconBox: "bg-peach-100 text-peach-700 dark:bg-peach-500/15 dark:text-peach-300",
    chip: "bg-peach-100/60 text-peach-700 ring-peach-100 dark:bg-peach-500/10 dark:text-peach-300 dark:ring-peach-500/20",
  },
};

const cardClass =
  "rounded-xl border border-zinc-200 bg-white transition-colors hover:border-brand-200 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-brand-500/30";

export function About() {
  const degree = education.filter((item) => item.type === "Educación");
  const certifications = education.filter((item) => item.type === "Certificación");

  return (
    <section id="sobre-mi" className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Sobre mí"
          number="01"
          title="Desarrollo de punta a punta"
          description="De sistemas críticos de seguros a apps móviles para el deporte."
        />

        <div className="mb-14 grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="space-y-4 text-base leading-relaxed text-zinc-600 lg:col-span-3 dark:text-zinc-400"
          >
            {profile.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="space-y-3 lg:col-span-2"
          >
            {[
              ["Stack principal", ".NET · SQL Server · React · Next.js"],
              ["Mobile", "React Native + Expo (iOS y Android)"],
              ["Metodología", "Scrum · Azure DevOps · Code review"],
            ].map(([label, value]) => (
              <li
                key={label}
                className={`${cardClass} flex flex-col px-5 py-3`}
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  {label}
                </span>
                <span className="mt-0.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {value}
                </span>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mb-16 grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => {
            const style = GROUP_STYLES[group.icon];
            const Icon = style.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`${cardClass} p-6`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                    {group.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.chip}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          Formación y certificaciones
        </h3>

        {degree.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`${cardClass} mb-4 flex items-start gap-4 p-6`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
                  {item.type}
                </span>
                {item.period ? (
                  <span className="text-xs font-medium text-zinc-500">{item.period}</span>
                ) : null}
              </div>
              <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {item.title}
              </h4>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {item.place}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`${cardClass} flex flex-col p-5`}
            >
              <div className="mb-2 flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peach-100 text-peach-700 dark:bg-peach-500/15 dark:text-peach-300">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </h4>
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {item.place}
                    {item.period ? ` · ${item.period}` : ""}
                  </p>
                </div>
              </div>
              <p className="flex-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
              {"link" in item && item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200"
                >
                  Ver certificado
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
