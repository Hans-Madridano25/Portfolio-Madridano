"use client";

import { motion } from "framer-motion";
import { fadeInUp, cardHover } from "@/app/lib/animations";

export default function Skills() {
  return (
    <motion.section
      id="skills"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="min-h-screen px-8 py-32"
    >
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
        Skills
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          "React",
          "Next.js",
          "Tailwind CSS",
          "Framer Motion",
          "TypeScript",
          "Python",
          "Django",
          "UI/UX Design",
        ].map((skill) => (
          <motion.div
            key={skill}
            whileHover={cardHover}
            className="p-6 bg-neutral-900 rounded-xl text-center text-yellow-400 font-semibold"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
