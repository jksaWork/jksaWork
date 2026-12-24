"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { HiDownload, HiMail } from "react-icons/hi";
import { fadeIn } from "@/constant/variants";
import { Avatar, ProjectsBtn, ParticlesContainer } from "@/components";
import { heroStack, intorDec, profile, stats } from "@/constant";
import { pacifico } from "@/lib/fonts";

function Home() {
  return (
    <div className="relative min-h-screen bg-primary/60 overflow-hidden">
      <div className="min-h-screen w-full bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
        <div className="relative z-20 container mx-auto flex min-h-screen flex-col justify-center px-5 pt-40 pb-28 text-center md:pt-32 xl:pb-10 xl:text-left">
          <motion.p
            variants={fadeIn("down", 0)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mb-3 text-sm uppercase tracking-[3px] text-white/70"
          >
            Hi, I&apos;m {profile.name} · {profile.location}
          </motion.p>

          <motion.h1
            variants={fadeIn("down", 0.1)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className={`${pacifico.className} text-4xl leading-tight md:text-6xl`}
          >
            Senior Software Engineer <br />
            &amp; <span className="text-accent">Tech Lead</span>
          </motion.h1>

          <motion.p
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mx-auto mt-5 max-w-xl text-base md:text-lg xl:mx-0"
          >
            {intorDec}
          </motion.p>

          <motion.ul
            variants={fadeIn("down", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            aria-label="Main technologies"
            className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-2 xl:mx-0 xl:justify-start"
          >
            {heroStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <li key={tech.name} className="chip">
                  <Icon aria-hidden="true" className="text-accent" />
                  {tech.name}
                </li>
              );
            })}
          </motion.ul>

          <motion.div
            variants={fadeIn("down", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-center xl:justify-start"
          >
            <ProjectsBtn />
            <div className="flex flex-wrap justify-center gap-3">
              <a href={profile.cvPath} download className="btn-primary">
                <HiDownload aria-hidden="true" /> Download CV
              </a>
              <Link href="/contact" className="btn-ghost">
                <HiMail aria-hidden="true" /> Contact me
              </Link>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-4 xl:mx-0"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-white/[0.15] pl-4 text-left first:border-l-0 first:pl-0">
                <p className="text-3xl font-extrabold text-accent md:text-4xl">
                  <CountUp end={stat.value} delay={1} />
                  {stat.suffix}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[1px] text-white/70 md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Background effects and avatar, large screens only */}
      <div className="pointer-events-none absolute top-0 right-0 hidden h-screen w-[1000px] md:block">
        <ParticlesContainer />
      </div>
      <div className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-[1200px] xl:block">
        <div className="bg-explosion translate-z-0 z-0 h-full w-full mix-blend-color-dodge xl:bg-cover xl:bg-right xl:bg-no-repeat"></div>
        <motion.div
          variants={fadeIn("up", 0.6)}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute -bottom-32 h-full max-h-[678px] w-full max-w-[737px] lg:right-[8%] 2xl:right-[3%]"
        >
          <Avatar />
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
