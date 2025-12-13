"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="
        relative min-h-screen
        px-8 py-32
        flex items-center justify-center
        overflow-hidden
        scroll-mt-24
      "
    >
      {/* BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[20vw] font-extrabold tracking-tight text-white/[0.03] select-none">
          ABOUT
        </span>
      </div>

      {/* SOFT AMBIENT GLOWS */}
      <motion.div
        animate={{ opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-yellow-400/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 -left-32 w-[360px] h-[360px] bg-yellow-400/5 rounded-full blur-[140px]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-24"
      >
        {/* LEFT — TEXT CONTENT */}
        <motion.div variants={item} className="space-y-10">
          <span className="text-sm tracking-widest text-yellow-400/70 uppercase">
            01 · About Me
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 leading-tight">
            Building with purpose,
            <br /> learning with intent.
          </h2>

          {/* ACCENT LINE */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-[2px] bg-yellow-400/60"
          />

          <p className="text-white/85 leading-relaxed max-w-xl">
            I’m{" "}
            <span className="text-white font-medium">
              Zedy Hans V. Madridano
            </span>
            , a 4th-year Information Technology student focused on{" "}
            <span className="text-white">Web and App Development</span>.
          </p>

          <p className="text-white/70 leading-relaxed max-w-xl">
            I enjoy transforming ideas into clean, functional, and user-centered
            digital experiences. I value clarity in design, structure in code,
            and building systems that are practical and maintainable.
          </p>

          <p className="text-white/60 leading-relaxed max-w-xl">
            I’m continuously learning through hands-on projects, exploring modern
            tools, and improving my workflow to better understand real-world
            development challenges.
          </p>
        </motion.div>

        {/* RIGHT — TIMELINE / HIGHLIGHTS */}
        <motion.div
          variants={container}
          className="relative flex flex-col gap-10"
        >
          {/* VERTICAL LINE */}
          <div className="absolute left-4 top-0 h-full w-[1px] bg-white/10" />

          {[
            {
              title: "Primary Focus",
              desc: "Web & Mobile Application Development",
            },
            {
              title: "Tech Stack",
              desc: "React, Next.js, Tailwind CSS, Django, TypeScript",
            },
            {
              title: "Academic Background",
              desc: "BS Information Technology — 4th Year",
            },
            {
              title: "Current Goal",
              desc: "Create reliable, real-world digital solutions",
            },
          ].map((data, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative pl-14"
            >
              {/* PULSING DOT */}
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[10px] top-2 w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_0_6px_rgba(250,204,21,0.12)]"
              />

              <div className="p-6 bg-neutral-900/90 rounded-xl border border-white/5 hover:bg-neutral-800/80 transition">
                <h3 className="text-yellow-400 font-semibold mb-2">
                  {data.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {data.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
