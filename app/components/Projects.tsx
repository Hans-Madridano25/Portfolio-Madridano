"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* =====================
   DATA
===================== */
const projects = [
  { index: "001.", name: "WhiteSpace Webs", tag: "Web Design", img: "/meyan.jpg" },
  { index: "002.", name: "NextGen Sites", tag: "Web Development", img: "/enverga.jpg" },
  { index: "003.", name: "BrandBuilders", tag: "Branding", img: "/sja.jpg" },
  { index: "004.", name: "Elemental Designs", tag: "UI Concept", img: "/meyan.jpg" },
];

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen bg-black py-48 overflow-hidden">
      {/* AMBIENT */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-white/5 blur-[180px] rounded-full" />

      <div className="relative max-w-[1500px] mx-auto px-20">
        {/* HEADER */}
        <div className="flex justify-between items-start mb-36">
          <div>
            <span className="text-xs tracking-widest text-white/60 uppercase">
              Project
            </span>
            <h2 className="mt-4 text-5xl font-semibold text-white leading-tight">
              Impactful Design
              <br />
              <span className="text-white/70">Solutions</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-2 text-sm text-white/60 hover:text-white transition cursor-pointer">
            View all <span>↗</span>
          </div>
        </div>

        {/* =====================
            LAYOUT WRAPPER
        ===================== */}
        <div className="relative">
          {/* LEFT YEAR */}
          <div className="absolute left-0 top-[260px] text-4xl text-white/60">
            2024
            <span className="block text-white/30 mt-2">→</span>
          </div>

          {/* RIGHT YEAR */}
          <div className="absolute right-0 top-[610px] text-4xl text-white/60">
            2023
            <span className="block text-white/30 mt-2">→</span>
          </div>

          {/* CARDS GRID — LOCKED POSITION */}
          <div className="ml-[260px] mr-[260px] grid grid-cols-2 gap-x-16 gap-y-40">
            {projects.map((p, i) => (
              <ProjectCard key={p.index} data={p} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================
   CARD
===================== */
function ProjectCard({
  data,
  delay,
}: {
  data: { index: string; name: string; tag: string; img: string };
  delay: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="
        relative w-[360px]
        rounded-[22px]
        bg-white/[0.045]
        border border-white/10
        overflow-hidden
      "
    >
      {/* INDEX */}
      <span className="absolute top-5 left-5 text-sm text-white/70 z-10">
        {data.index}
      </span>

      {/* IMAGE */}
      <div className="relative h-[280px] overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image src={data.img} alt={data.name} fill className="object-cover" />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

        {/* VIEW */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <div className="w-16 h-16 rounded-full bg-blue-400 text-black flex items-center justify-center text-sm font-medium">
            VIEW
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <h3 className="text-base font-medium text-white">{data.name}</h3>
        <p className="text-sm text-white/60 mt-1">{data.tag}</p>
      </div>
    </motion.article>
  );
}
