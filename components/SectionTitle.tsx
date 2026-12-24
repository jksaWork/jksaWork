"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/constant/variants";
import { pacifico } from "@/lib/fonts";

type SectionTitleProps = {
  children: ReactNode;
  intro?: string;
  center?: boolean;
};

const SectionTitle = ({ children, intro, center }: SectionTitleProps) => {
  return (
    <motion.div
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      animate="show"
      exit="hidden"
      className={`mb-10 ${center ? "text-center" : "text-center lg:text-left"}`}
    >
      <h1 className={`${pacifico.className} text-4xl md:text-5xl capitalize`}>
        {children}
      </h1>
      {intro && (
        <p className={`mt-4 max-w-2xl ${center ? "mx-auto" : "mx-auto lg:mx-0"}`}>
          {intro}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
