"use client";

import { motion } from "framer-motion";
import { fadeInUp, cardHover } from "@/app/lib/animations";

export default function Certificates() {
  return (
    <motion.section
      id="certificates"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="min-h-screen px-8 py-32"
    >
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
        Certificates
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((c) => (
          <motion.div
            key={c}
            whileHover={cardHover}
            className="p-6 bg-neutral-900 rounded-xl text-center"
          >
            <div className="h-40 bg-yellow-400/10 rounded-lg mb-4" />
            <h3 className="font-semibold text-yellow-400 mb-2">
              Certificate {c}
            </h3>
            <p className="text-white/60 text-sm">
              Certificate description here.
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
