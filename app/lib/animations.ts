import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1], // ✅ TypeScript-safe easeOut
    },
  },
};

export const cardHover = {
  scale: 1.05,
  boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
};
