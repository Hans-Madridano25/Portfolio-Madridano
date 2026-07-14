"use client";

import { motion } from "framer-motion";
import { glass, section, title, subtitle, orb } from "@/app/lib/ui";

export default function Contact() {
  return (
    <section id="contact" className={section}>
      <div className={`${orb} -top-10 left-0 w-72 h-72 bg-violet-500`} />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`${glass} p-8`}
        >
          <h2 className={title}>Let’s work together</h2>
          <p className={subtitle}>
            Got a project or idea? Let’s make it real.
          </p>

          <form className="mt-6 grid md:grid-cols-2 gap-4">
            <input
              className="bg-white/5 border border-white/10 rounded-xl p-3"
              placeholder="Name"
            />
            <input
              className="bg-white/5 border border-white/10 rounded-xl p-3"
              placeholder="Email"
            />
            <textarea
              className="md:col-span-2 bg-white/5 border border-white/10 rounded-xl p-3 min-h-[120px]"
              placeholder="Message"
            />
            <button className="md:col-span-2 rounded-xl bg-white text-black py-3">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
