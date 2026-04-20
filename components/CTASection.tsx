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

export default function CTASection() {
  return (
    <section className="py-24 px-6 md:px-8 lg:px-12 bg-white border-t border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-8"
        >
          <motion.p
            variants={cardVariant}
            className="text-xs uppercase tracking-widest text-[#525252] font-medium"
          >
            Get started today
          </motion.p>

          <motion.h2
            variants={cardVariant}
            className="text-5xl md:text-7xl font-bold text-black leading-tight tracking-tight"
          >
            Start knowing
            <br />
            <span className="italic">your customers.</span>
          </motion.h2>

          <motion.div variants={cardVariant} className="w-12 h-px bg-black" />

          <motion.p
            variants={cardVariant}
            className="text-sm text-[#525252] leading-relaxed max-w-md"
          >
            Join 2,400+ companies that use June to automatically understand
            product usage — without building a single dashboard.
          </motion.p>

          <motion.div variants={cardVariant} className="flex flex-wrap gap-3">
            <Button variant="primary" href="#">
              Get started free →
            </Button>
            <Button variant="secondary" href="#">
              Book a demo
            </Button>
          </motion.div>

          <motion.p
            variants={cardVariant}
            className="text-xs text-[#525252] tracking-wide"
          >
            No credit card required · Setup in 5 minutes · Cancel anytime
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
