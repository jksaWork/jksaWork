"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { HiAcademicCap, HiBadgeCheck, HiTranslate } from "react-icons/hi";
import { fadeIn } from "@/constant/variants";
import { SectionTitle } from "@/components";
import {
  SkillIntorDesc,
  credentials,
  skillGroups,
  spokenLanguages,
  stats,
} from "@/constant";

const tabs = ["skills", "credentials"] as const;
type Tab = (typeof tabs)[number];

function AboutComponents() {
  const [tab, setTab] = useState<Tab>("skills");

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
      {/* Left: intro and numbers */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionTitle intro={SkillIntorDesc}>
          My <span className="text-accent">skills</span> &amp; toolkit
        </SectionTitle>
        <motion.div
          variants={fadeIn("down", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="mx-auto grid max-w-md grid-cols-3 gap-4 lg:mx-0"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="card p-4 text-center lg:text-left">
              <p className="text-3xl font-extrabold text-accent">
                <CountUp end={stat.value} delay={1} />
                {stat.suffix}
              </p>
              <p className="mt-1 text-xs uppercase leading-snug tracking-[1px] text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right: tabs */}
      <div>
        <div role="tablist" aria-label="Skills and credentials" className="mb-6 flex justify-center gap-8 lg:justify-start">
          {tabs.map((name) => (
            <button
              key={name}
              role="tab"
              type="button"
              aria-selected={tab === name}
              onClick={() => setTab(name)}
              className={`relative pb-2 text-lg capitalize transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:transition-all after:duration-500 ${
                tab === name
                  ? "text-accent after:w-full after:bg-accent"
                  : "text-white/80 hover:text-white after:w-8 after:bg-white/60"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {tab === "skills" && (
          <div role="tabpanel" className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((group, index) => {
              const GroupIcon = group.icon;
              return (
                <motion.section
                  key={group.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.06 }}
                  className="card card-hover p-5"
                >
                  <h2 className="mb-4 flex items-center gap-3 text-lg font-semibold">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/[0.15] text-accent">
                      <GroupIcon aria-hidden="true" />
                    </span>
                    {group.title}
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <li key={skill.name} className="chip">
                          {Icon && <Icon aria-hidden="true" className="text-accent" />}
                          {skill.name}
                        </li>
                      );
                    })}
                  </ul>
                </motion.section>
              );
            })}
          </div>
        )}

        {tab === "credentials" && (
          <div role="tabpanel" className="grid gap-4">
            {credentials.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                className="card flex items-start gap-4 p-5"
              >
                <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-accent/[0.15] text-xl text-accent">
                  {index === 0 ? <HiAcademicCap aria-hidden="true" /> : <HiBadgeCheck aria-hidden="true" />}
                </span>
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-sm">
                    {item.issuer}
                    {item.period ? ` · ${item.period}` : ""}
                  </p>
                </div>
              </motion.div>
            ))}
            <div className="card flex items-start gap-4 p-5">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-accent/[0.15] text-xl text-accent">
                <HiTranslate aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-semibold">Languages</h2>
                {spokenLanguages.map((lang) => (
                  <p key={lang.name} className="text-sm">
                    {lang.name}: {lang.level}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AboutComponents;
