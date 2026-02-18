"use client";

import { motion } from "framer-motion";

type AnimatedServiceCardProps = {
  title: string;
  desc: string;
  index?: number;
};

export function AnimatedServiceCard({ title, desc, index = 0 }: AnimatedServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-panel p-5 sm:p-6"
    >
      <h3 className="text-sm font-semibold text-neutral-900 sm:text-base">
        {title}
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
        {desc}
      </p>
    </motion.article>
  );
}

