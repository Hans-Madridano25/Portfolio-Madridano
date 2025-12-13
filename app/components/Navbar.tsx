"use client";

import { motion } from "framer-motion";
import { navItems } from "@/app/lib/nav";

type Props = {
  activeSection: string;
  onNavClick: (id: string) => void;
};

export default function Navbar({ activeSection, onNavClick }: Props) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md">
      <div className="w-full px-8 h-20 flex items-center">
        <span className="text-lg font-semibold tracking-wide">My Portfolio</span>

        <ul className="ml-auto flex gap-10 text-sm uppercase tracking-wider">
          {navItems.map((item) => (
            <li key={item.id}>
              <motion.button
                whileHover={{ scale: 1.08 }}
                onClick={() => onNavClick(item.id)}
                className={`relative transition ${
                  activeSection === item.id
                    ? "text-yellow-400"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 -bottom-1 w-full h-[2px] bg-yellow-400"
                  />
                )}
              </motion.button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
