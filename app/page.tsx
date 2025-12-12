"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    const sections: string[] = ["home", "about", "education", "skills", "projects", "contact"];

    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      sections.forEach((id: string) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: { name: string; id: string }[] = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Education", id: "education" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const cardHover = { scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" };

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const FloatingShape = ({
    size,
    color,
    duration,
    top,
    left,
    rotate = false,
    shape = "circle",
  }: {
    size: number;
    color: string;
    duration: number;
    top: string;
    left: string;
    rotate?: boolean;
    shape?: "circle" | "square" | "triangle";
  }) => {
    const style: any = { width: size, height: size, top, left };
    if (shape === "triangle") {
      style.width = 0;
      style.height = 0;
      style.borderLeft = `${size / 2}px solid transparent`;
      style.borderRight = `${size / 2}px solid transparent`;
      style.borderBottom = `${size}px solid ${color.replace("/20", "/40")}`;
      style.background = "transparent";
    }

    return (
      <motion.div
        animate={{
          x: [-30, 30, -30],
          y: [-30, 30, -30],
          rotate: rotate ? [0, 180, 360] : 0,
        }}
        transition={{ duration: duration, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute ${shape !== "triangle" ? "rounded-full" : ""} ${
          shape !== "triangle" ? color : ""
        }`}
        style={style}
      />
    );
  };

  return (
    <main className="relative w-full bg-gray-900 text-gray-100 overflow-x-hidden font-sans">
      {/* FLOATING SHAPES */}
      {mounted && (
        <>
          <FloatingShape size={300} color="bg-cyan-500/20" duration={25} top="10%" left="5%" rotate />
          <FloatingShape size={400} color="bg-purple-500/20" duration={30} top="70%" left="10%" />
          <FloatingShape size={200} color="bg-pink-500/20" duration={20} top="40%" left="80%" rotate />
          <FloatingShape size={250} color="bg-green-400/20" duration={35} top="20%" left="60%" />
          <FloatingShape size={150} color="bg-yellow-400/20" duration={28} top="60%" left="50%" shape="square" rotate />
          <FloatingShape size={120} color="bg-pink-500/20" duration={22} top="30%" left="30%" shape="triangle" rotate />
          <FloatingShape size={200} color="bg-purple-400/20" duration={26} top="15%" left="75%" shape="square" />
        </>
      )}

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur-md shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-16">
          <span className="text-2xl font-bold text-cyan-400 tracking-wide">Hanzo</span>
          <ul className="flex gap-8">
            {navItems.map((item) => (
              <li key={item.id} className="relative">
                <motion.button
                  onClick={() => handleNavClick(item.id)}
                  whileHover={{ scale: 1.1, color: "#22d3ee" }}
                  whileTap={{ scale: 0.95 }}
                  className={`font-medium transition-colors duration-300 ${
                    activeSection === item.id ? "text-cyan-400" : "text-gray-300"
                  }`}
                >
                  {item.name}
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="underline"
                      className="absolute left-0 -bottom-1 w-full h-0.5 bg-cyan-400 rounded"
                    />
                  )}
                </motion.button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* HERO SECTION (OPTION C – VERY CLOSE) */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col md:flex-row items-center justify-center 
        px-6 md:px-24 lg:px-32 py-40 md:py-48 
        gap-6 md:gap-10 overflow-hidden"
      >
        {/* TEXT */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex-1 z-10 text-left max-w-lg md:max-w-xl"
        >
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-tight bg-clip-text 
          text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-gradient-x">
            Hey, I’m <span className="text-cyan-400">Zedy Hans V. Madridano</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-300">
            4th-year IT – Web & App Development student passionate about crafting modern web and mobile experiences.
          </p>

          <motion.div
            className="mt-12 flex flex-wrap gap-6 justify-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            <motion.button
              whileHover={cardHover}
              className="px-10 py-4 rounded-3xl bg-cyan-400 text-gray-900 font-bold shadow-xl transition"
            >
              View My Work
            </motion.button>
            <motion.button
              whileHover={cardHover}
              className="px-10 py-4 rounded-3xl border-2 border-cyan-400 text-cyan-400 font-bold shadow"
            >
              Let’s Talk
            </motion.button>
          </motion.div>

          <motion.div
            className="mt-10 flex gap-8 text-cyan-400 font-semibold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <a href="#" className="hover:text-cyan-300 transition">GitHub</a>
            <a href="#" className="hover:text-cyan-300 transition">LinkedIn</a>
            <a href="#" className="hover:text-cyan-300 transition">Portfolio</a>
          </motion.div>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 20 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.3 }}
          className="flex-1 flex justify-center relative"
        >
          <motion.div
            whileHover={{ rotate: 10, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-80 h-80 md:w-96 md:h-96 bg-gray-800/20 backdrop-blur-xl border border-gray-700/30 
            rounded-3xl shadow-2xl overflow-hidden relative rotate-12 flex items-center justify-center"
          >
            <Image
              src="/meyan.jpg"
              alt="Zedy Hans V. Madridano"
              fill
              className="object-cover rounded-3xl"
              priority
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-24 py-32 relative z-10"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">About Me</h2>
        <p className="max-w-3xl text-center text-gray-300 text-lg">
          I’m Zedy Hans V. Madridano, a 4th-year IT – Web & App Development student.
        </p>
      </motion.section>

      {/* EDUCATION */}
      <motion.section
        id="education"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-24 py-32 bg-gray-800 relative z-10"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">Education</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
          {[
            { title: "Bachelor of Science in Information Technology", desc: "4th Year – Web & App Development — [Your University Name]" },
            { title: "Senior High School", desc: "[Your Senior High School Name]" }
          ].map((edu) => (
            <motion.div
              key={edu.title}
              whileHover={cardHover}
              className="p-6 bg-gray-900 rounded-2xl shadow-lg transition"
            >
              <h3 className="font-bold text-lg mb-2 text-cyan-400">{edu.title}</h3>
              <p className="text-gray-300">{edu.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-24 py-32 relative z-10"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl w-full">
          {["React", "Next.js", "Tailwind CSS", "Framer Motion", "JavaScript", "TypeScript", "Django", "Python"].map((skill) => (
            <motion.div
              key={skill}
              whileHover={cardHover}
              className="p-6 bg-gray-900 rounded-2xl shadow-lg text-center font-semibold text-cyan-400 transition"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-24 py-32 relative z-10"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full">
          {[1, 2, 3, 4].map((project) => (
            <motion.div
              key={project}
              whileHover={cardHover}
              className="p-6 bg-gray-900 rounded-2xl shadow-lg transition"
            >
              <div className="w-full h-52 bg-cyan-500/20 rounded-2xl mb-4"></div>
              <h3 className="font-bold text-lg mb-2 text-cyan-400">Project {project}</h3>
              <p className="text-gray-300">
                Short description about this project.
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="min-h-screen flex flex-col items-center justify-center px-6 md:px-24 py-32 bg-gray-800 relative z-10"
      >
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">Contact Me</h2>
        <p className="text-center max-w-xl text-gray-300 mb-6">
          Interested in collaborating? Reach out and let’s create something amazing.
        </p>
        <motion.a
          href="mailto:youremail@example.com"
          whileHover={cardHover}
          className="px-10 py-4 rounded-3xl bg-cyan-400 text-gray-900 font-bold shadow-xl transition"
        >
          Send Email
        </motion.a>
      </motion.section>

      <footer className="w-full py-6 text-center text-gray-400">
        © {new Date().getFullYear()} Zedy Hans V. Madridano — 4th Year IT Student
      </footer>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 8s ease infinite;
        }
      `}</style>
    </main>
  );
}
