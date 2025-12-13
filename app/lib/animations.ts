export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export const cardHover = {
  scale: 1.05,
  boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
};
