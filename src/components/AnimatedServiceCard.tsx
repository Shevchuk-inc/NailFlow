"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type AnimatedServiceCardProps = {
  title: string;
  desc: string;
};

export function AnimatedServiceCard({ title, desc }: AnimatedServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
      className="glass-panel p-5 sm:p-6"
    >
      <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
        {title}
      </h3>
      <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">
        {desc}
      </p>
    </motion.article>
  );
}

