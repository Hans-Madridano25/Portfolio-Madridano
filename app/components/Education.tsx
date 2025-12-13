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
    desc: "This is where I strengthened my technical foundation and focused on building real-world web and application projects, while continuously improving my problem-solving and development workflow.",
    image: "/enverga.jpg",
    logo: "/eulogo.png",
  },
  {
    id: "sja",
    title: "St. Joseph Academy of Sariaya, Quezon",
    subtitle: "Elementary · Junior High · Senior High (HUMSS)",
    years: "2010 — 2022",
    desc: "This is where my academic foundation was formed, from elementary through senior high school. My HUMSS background strengthened my communication skills, critical thinking, and understanding of people—skills that influence how I design user-focused digital experiences today.",
    image: "/sja.jpg",
    logo: "/sjalogo.png",
  },
];

export default function Education() {
  const router = useRouter();

  return (
    <motion.section
      id="education"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="relative min-h-screen px-8 py-32 bg-neutral-900 overflow-hidden"
    >
      {/* DIVIDERS */}
      <div className="absolute top-0 left-0 w-full h-px bg-white/10" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-white/10" />

      {/* GLOWS */}
      <div className="absolute top-1/2 -left-40 w-[420px] h-[420px] bg-yellow-400/10 rounded-full blur-[160px]" />
      <div className="absolute bottom-1/4 -right-40 w-[360px] h-[360px] bg-yellow-400/5 rounded-full blur-[160px]" />

      {/* GRID TEXTURE */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-28 flex items-start gap-8">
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
              Each academic stage contributed to how I think, learn,
              and approach real-world development challenges today.
            </p>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {schools.map((school) => (
            <motion.div
              key={school.id}
              whileHover={{ y: -14 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              onClick={() => router.push(`/education/${school.id}`)}
              className="
                group relative rounded-2xl overflow-hidden cursor-pointer
                border border-white/5 bg-black/40 backdrop-blur-sm
                hover:border-yellow-400/30
                hover:shadow-[0_30px_80px_rgba(0,0,0,0.55)]
                transition
              "
            >
              {/* IMAGE */}
              <div className="relative h-[440px] w-full overflow-hidden">
                <Image
                  src={school.image}
                  alt={school.title}
                  fill
                  className="object-cover transition duration-[1200ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/30" />
              </div>

              {/* LOGO */}
              <div className="absolute top-6 left-6 z-10">
                <div className="relative w-14 h-14 bg-black/70 rounded-xl p-2 backdrop-blur-sm">
                  <Image
                    src={school.logo}
                    alt={`${school.title} logo`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* CONTENT */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-xs tracking-widest text-yellow-400/80 uppercase mb-2">
                  {school.years}
                </span>

                <h3 className="text-2xl font-semibold text-yellow-400">
                  {school.title}
                </h3>

                <p className="text-white/80 text-sm mb-3">
                  {school.subtitle}
                </p>

                <p className="text-white/65 text-sm leading-relaxed max-w-sm">
                  {school.desc}
                </p>

                {/* CTA — NOW HOVER ONLY */}
                <span
                  className="
                    mt-6 inline-flex items-center gap-2
                    text-sm text-yellow-400
                    opacity-0
                    translate-y-2
                    group-hover:opacity-100
                    group-hover:translate-y-0
                    transition-all duration-300
                  "
                >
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
