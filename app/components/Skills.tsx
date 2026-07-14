"use client";

import { motion } from "framer-motion";
import { glass, section, title, subtitle, orb } from "@/app/lib/ui";

const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Supabase",
  "Expo",
  "Figma",
];

export default function Skills() {
  return (
    <section id="skills" className={section}>
      <div className={`${orb} -top-20 right-10 w-80 h-80 bg-emerald-400`} />

      <div className="max-w-6xl mx-auto">
        <h2 className={title}>Skills</h2>
        <p className={subtitle}>
          Technologies and tools I use to build modern applications.
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`${glass} p-4 text-center text-sm`}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
