"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { fadeInUp } from "@/app/lib/animations";

const schools = [
  {
    id: "enverga",
    title: "Manuel S. Enverga University Foundation",
    subtitle: "BS Information Technology · Web & App Development",
    years: "2022 — Present",
    desc: "This is where I strengthened my technical foundation and focused on building real-world web and application projects.",
    image: "/education-college.jpg",
  },
  {
    id: "sja",
    title: "St. Joseph Academy of Sariaya, Quezon",
    subtitle: "Senior & Junior High School · STEM",
    years: "2016 — 2022",
    desc: "This stage shaped my discipline, analytical thinking, and early interest in technology and problem-solving.",
    image: "/education-shs.jpg",
  },
];

export default function Education() {
  const router = useRouter();

  const handleNavigate = (id: string) => {
    // ready for future deep dive pages
    router.push(`/education/${id}`);
  };

  return (
    <motion.section
      id="education"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="relative min-h-screen px-8 py-32 bg-neutral-900 overflow-hidden"
    >
      {/* SUBTLE GLOW */}
      <div className="absolute top-1/3 -left-32 w-[360px] h-[360px] bg-yellow-400/10 rounded-full blur-[140px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* SECTION HEADER */}
        <div className="mb-24 flex items-start gap-8">
          <div className="w-[2px] h-24 bg-yellow-400/70 mt-2" />

          <div>
            <span className="text-sm tracking-widest text-yellow-400/70 uppercase">
              02 · Education
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mt-3 leading-tight">
              Where my foundation
              <br /> was built.
            </h2>
            <p className="text-white/60 max-w-xl mt-6 leading-relaxed">
              Each stage of my academic journey shaped how I think, learn,
              and approach real-world development today.
            </p>
          </div>
        </div>

        {/* EDUCATION CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {schools.map((school) => (
            <motion.div
              key={school.id}
              whileHover={{ y: -12 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={() => handleNavigate(school.id)}
              className="
                group relative rounded-2xl overflow-hidden cursor-pointer
                border border-white/5 bg-black/40 backdrop-blur-sm
                hover:border-yellow-400/30
                shadow-[0_0_0_rgba(0,0,0,0)]
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]
                transition
              "
            >
              {/* IMAGE */}
              <div className="relative h-[420px] w-full">
                <Image
                  src={school.image}
                  alt={school.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition duration-700"
                />
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/35 transition" />
              </div>

              {/* CONTENT */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-xs tracking-widest text-yellow-400/80 uppercase mb-2">
                  {school.years}
                </span>

                <h3 className="text-2xl font-semibold text-yellow-400 leading-snug">
                  {school.title}
                </h3>

                <p className="text-white/80 text-sm mb-3">
                  {school.subtitle}
                </p>

                <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                  {school.desc}
                </p>

                {/* CTA */}
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-yellow-400 opacity-0 group-hover:opacity-100 transition">
                  View academic journey
                  <span className="group-hover:translate-x-1 transition">→</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
