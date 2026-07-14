"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { fadeInUp } from "@/app/lib/animations";
import { RefObject } from "react";

type Props = {
  heroRef: RefObject<HTMLDivElement | null>;
};

export default function Hero({ heroRef }: Props) {
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const nameY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const nameOpacity = useTransform(scrollYProgress, [0, 1], [0.7, 0.5]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center px-8 pt-40 overflow-hidden"
    >
      {/* SPLIT NAME — DO NOT TOUCH */}
      <motion.div
        style={{ y: nameY, opacity: nameOpacity }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{
          duration: 1.6,
          ease: [0.22, 1, 0.36, 1], // smoother cinematic ease
        }}
        className="
          absolute inset-0
          flex items-start justify-between
          pt-[21rem] md:pt-[19rem]
          px-10
          text-[13vw] md:text-[11vw]
          font-extrabold tracking-[-0.05em]
          text-yellow-400
          select-none pointer-events-none
          z-0
        "
      >
        <span className="leading-none translate-x-25">ZEDY</span>
        <span className="leading-none -translate-x-15">HANS</span>
      </motion.div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        
        {/* LEFT TEXT */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <p className="uppercase text-sm tracking-widest text-white/60">
            Web & App Developer
          </p>
          <p className="text-white/80 leading-relaxed max-w-sm">
            I design and build clean, modern, and functional digital experiences.
          </p>
        </motion.div>

        {/* CENTER IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{
            duration: 1.4,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex justify-center z-20 -translate-y-12"
        >
          <div className="relative w-72 h-96 md:w-80 md:h-[26rem] bg-neutral-900 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/meyan.jpg"
              alt="Zedy Hans"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* RIGHT TEXT */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          transition={{ delay: 0.5 }}
          className="space-y-6 text-right mt-10"
        >
          <p className="text-white/70 leading-relaxed max-w-sm ml-auto">
            Creating thoughtful interfaces backed by solid development skills.
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 180, damping: 14 }}
            className="
              inline-block
              px-8 py-3
              rounded-full
              bg-yellow-400
              text-black
              font-semibold
              tracking-wide
              shadow-lg
              hover:bg-yellow-300
            "
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
