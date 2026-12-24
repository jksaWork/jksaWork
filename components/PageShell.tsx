"use client";
import { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Transition from "./Transition";
import Circles from "./Circles";

type PageShellProps = {
  pageKey: string;
  children: ReactNode;
  decoration?: ReactNode;
};

/*
 * Shared wrapper for the content pages.
 * The page grows with its content and scrolls, the top padding clears the
 * header, the bottom padding clears the mobile nav bar and the right
 * padding clears the desktop side nav.
 */
const PageShell = ({ pageKey, children, decoration }: PageShellProps) => {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-primary/60">
      <AnimatePresence mode="wait">
        <motion.div key={pageKey}>
          <Transition />
        </motion.div>
      </AnimatePresence>
      {decoration}
      <div className="pointer-events-none">
        <Circles />
      </div>
      <main className="relative z-20 container mx-auto px-5 pt-40 md:pt-32 pb-28 xl:pb-16 xl:pr-28">
        {children}
      </main>
    </div>
  );
};

export default PageShell;
