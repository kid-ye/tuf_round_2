"use client";

import { motion } from "framer-motion";
import Button from "./Button";

const cardVariant = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.1 },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export default function HeroSection() {
  return (
    <section className="py-24 px-6 md:px-8 lg:px-12 bg-white border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-8"
        >
          <motion.p
            variants={cardVariant}
            className="text-xs uppercase tracking-widest text-[#525252] font-medium"
          >
            Product Analytics — 2024
          </motion.p>

          <motion.h1
            variants={cardVariant}
            className="text-5xl md:text-7xl font-bold text-black leading-tight tracking-tight"
          >
            Know your
            <br />
            <span className="italic">customers.</span>
          </motion.h1>

          <motion.div variants={cardVariant} className="w-12 h-px bg-black" />

          <motion.p
            variants={cardVariant}
            className="text-sm text-[#525252] leading-relaxed max-w-md"
          >
            June turns raw product data into clear customer reports —
            automatically. No dashboards to build. No analysts needed.
          </motion.p>

          <motion.div variants={cardVariant} className="flex flex-wrap gap-3">
            <Button variant="primary" href="#features">
              See how it works →
            </Button>
            <Button variant="secondary" href="#">
              Sign up free
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
