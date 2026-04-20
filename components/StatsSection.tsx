"use client";

import { motion } from "framer-motion";

const stats = [
  { id: "companies", value: "2,400+", label: "Companies tracked" },
  { id: "reports", value: "18M", label: "Reports generated" },
  { id: "time-saved", value: "94%", label: "Less time on reporting" },
  { id: "integrations", value: "40+", label: "CRM integrations" },
];

const cardVariant = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.1 },
  },
};

export default function StatsSection() {
  return (
    <section className="bg-black border-b border-black">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 py-24">
        <motion.div
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={cardVariant}
              className="px-8 py-10 flex flex-col gap-3 first:pl-0 last:pr-0"
            >
              <span className="text-4xl md:text-5xl font-bold text-white leading-none tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-white/40 font-medium">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
