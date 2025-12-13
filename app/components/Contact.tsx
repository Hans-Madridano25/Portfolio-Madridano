"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/app/lib/animations";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="min-h-screen px-8 py-32 flex flex-col items-center justify-center"
    >
      <h2 className="text-4xl font-bold text-yellow-400 mb-6">
        Contact Me
      </h2>
      <p className="text-white/70 mb-8 text-center max-w-xl">
        Want to collaborate or work together? Let’s talk.
      </p>
      <a
        href="mailto:youremail@example.com"
        className="px-8 py-4 rounded-full bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
      >
        Send Email
      </a>
    </motion.section>
  );
}
