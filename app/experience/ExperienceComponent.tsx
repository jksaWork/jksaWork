"use client";
import { motion } from "framer-motion";
import { HiCalendar, HiLocationMarker } from "react-icons/hi";
import { SectionTitle } from "@/components";
import { experience } from "@/constant";

function ExperienceComponent() {
  return (
    <>
      <SectionTitle intro="6+ years building and leading production systems, from full stack developer to tech lead.">
        Work <span className="text-accent">experience</span>
      </SectionTitle>

      <ol className="relative mx-auto max-w-4xl border-l border-white/[0.15] pl-8 lg:mx-0">
        {experience.map((job, index) => (
          <motion.li
            key={job.role + job.period}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            className="relative mb-6 last:mb-0"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[41px] top-6 h-4 w-4 rounded-full border-2 ${
                job.current
                  ? "border-accent bg-accent shadow-[0_0_0_6px_rgba(241,48,36,0.2)]"
                  : "border-white/50 bg-primary"
              }`}
            />
            <article className="card card-hover p-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 className="text-xl font-semibold">{job.role}</h2>
                {job.current && (
                  <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-xs font-medium text-accent">
                    Current
                  </span>
                )}
              </div>
              <p className="text-lg font-medium text-accent">{job.company}</p>
              <div className="mt-1 mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <HiCalendar aria-hidden="true" /> {job.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HiLocationMarker aria-hidden="true" /> {job.location}
                </span>
              </div>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-accent">
                {job.points.map((point) => (
                  <li key={point} className="text-white/80">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ol>
    </>
  );
}

export default ExperienceComponent;
