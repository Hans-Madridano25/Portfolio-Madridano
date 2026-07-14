"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

/* =====================
   EXACT SAME ANIMATION AS ABOUT
===================== */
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

/* =====================
   DATA (UNCHANGED)
===================== */
const schools = [
  {
    id: "enverga",
    title: "Manuel S. Enverga University Foundation",
    subtitle: "BS Information Technology · Mobile Web & App Development",
    years: "2022 — Present",
    desc: "This is where I strengthened my technical foundation and focused on building real-world web and application projects, while continuously improving my problem-solving and development workflow.",
    image: "/enverga.jpg",
    logo: "/eulogo.png",
  },
  {
    id: "sja",
    title: "St. Joseph Academy of Sariaya, Quezon",
    subtitle:
      "Kindergarten · Elementary · Junior High · Senior High (HUMSS)",
    years: "2008 — 2022",
    desc: "This is where my academic foundation was formed, from elementary through senior high school. My HUMSS background strengthened my communication skills, critical thinking, and understanding of people—skills that influence how I design user-focused digital experiences today.",
    image: "/sja.jpg",
    logo: "/sjalogo.png",
  },
];

export default function Education() {
  const router = useRouter();

  return (
    <section
      id="education"
      className="
        relative min-h-screen
        bg-neutral-950
        py-48
        overflow-hidden
        scroll-mt-32
      "
    >
      {/* BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[20vw] font-extrabold tracking-tight text-white/[0.03] select-none">
          EDUCATION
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
        className="relative z-10 max-w-6xl mx-auto px-8"
      >
        {/* HEADER */}
        <motion.div variants={item} className="space-y-10 mb-48">
          <span className="text-sm tracking-widest text-yellow-400/70 uppercase">
            02 · Education
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 leading-tight">
            Where my <span className="text-yellow-400">thinking</span>
            <br /> was trained.
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-[2px] bg-yellow-400/60"
          />

          <p className="text-white/70 leading-relaxed max-w-xl">
            Not just years and institutions — but environments that shaped how I
            analyze, communicate, and build systems with intention.
          </p>
        </motion.div>

        {/* IMMERSIVE STACK */}
        <div className="flex flex-col gap-48">
          {schools.map((school, index) => (
            <motion.article
              key={school.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => router.push(`/education/${school.id}`)}
              className="group relative cursor-pointer rounded-[36px] overflow-hidden"
            >
              {/* IMAGE */}
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 140, damping: 28 }}
                className="relative h-[520px] w-full"
              >
                <Image
                  src={school.image}
                  alt={school.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
              </motion.div>

              {/* ✅ LIGHTER DESCRIPTION BOX */}
              <motion.div
                initial={{ x: index % 2 === 0 ? -60 : 60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`
                  absolute bottom-[-90px]
                  ${index % 2 === 0 ? "left-12" : "right-12"}
                  max-w-xl
                  rounded-3xl
                  p-10
                  bg-white/10
                  backdrop-blur-xl
                  border border-white/20
                  shadow-[0_40px_120px_rgba(0,0,0,0.55)]
                `}
              >
                <span className="text-xs tracking-[0.3em] text-yellow-400 uppercase">
                  {school.years}
                </span>

                <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-white">
                  {school.title}
                </h3>

                <p className="mt-2 text-white/70 text-sm">
                  {school.subtitle}
                </p>

                <div className="mt-4 h-[1px] w-16 bg-yellow-400/60" />

                <p className="mt-5 text-white/75 leading-relaxed text-sm">
                  {school.desc}
                </p>

                <div className="mt-7 inline-flex items-center gap-2 text-sm text-yellow-400">
                  View academic journey
                  <span className="group-hover:translate-x-1 transition">
                    →
                  </span>
                </div>
              </motion.div>

              {/* LOGO */}
              <div className="absolute top-8 left-8 w-14 h-14 rounded-xl bg-black/60 backdrop-blur-md p-2 border border-white/10">
                <Image
                  src={school.logo}
                  alt={`${school.title} logo`}
                  fill
                  className="object-contain"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
