"use client";
import { motion } from "framer-motion";
import { RxArrowTopRight } from "react-icons/rx";
import { HiCheckCircle } from "react-icons/hi";
import { SectionTitle } from "@/components";
import { WorkIntro, coreProjects, otherProjects } from "@/constant";

function WorkComponent() {
  return (
    <>
      <SectionTitle intro={WorkIntro}>
        My <span className="text-accent">projects</span>
      </SectionTitle>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {coreProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
            className="card card-hover flex flex-col p-6"
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-[2px] text-accent">
              {project.sector}
            </p>
            <h2 className="mb-2 text-xl font-semibold">{project.title}</h2>
            <p className="mb-4">{project.description}</p>
            <ul className="mb-5 space-y-2 text-sm text-white/80">
              {project.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <HiCheckCircle aria-hidden="true" className="mt-0.5 flex-none text-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <h2 className="mt-14 mb-6 text-center text-2xl font-semibold lg:text-left">
        More <span className="text-accent">projects</span>
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {otherProjects.map((project) => {
          const body = (
            <>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold">{project.title}</h3>
                {project.url && (
                  <RxArrowTopRight
                    aria-hidden="true"
                    className="flex-none text-xl transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent"
                  />
                )}
              </div>
              <p className="mt-1 text-sm">{project.description}</p>
              <p className="mt-3 text-xs uppercase tracking-[1px] text-white/70">
                {project.tech.join(" · ")}
              </p>
            </>
          );
          return project.url ? (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group block p-5"
            >
              {body}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <div key={project.title} className="card p-5">
              {body}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default WorkComponent;
