"use client";

import { motion } from "framer-motion";
import { fadeInUp, cardHover } from "@/app/lib/animations";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="min-h-screen px-8 py-32 bg-neutral-900"
    >
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
        Projects
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {[1, 2, 3, 4].map((p) => (
          <motion.div
            key={p}
            whileHover={cardHover}
            className="p-6 bg-black rounded-xl"
          >
            <div className="h-48 bg-yellow-400/10 rounded-lg mb-4" />
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Project {p}
            </h3>
            <p className="text-white/70">
              Short description of the project.
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
