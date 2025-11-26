// Shared animation variants for consistent animations across the site
// Uses "as const" to satisfy TypeScript strict typing for framer-motion

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
} as const;

export const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
} as const;

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
} as const;

// Viewport settings for consistent trigger points
export const defaultViewport = {
  once: true,
  margin: "-50px" as const,
};

export const cardViewport = {
  once: true,
  margin: "-100px" as const,
};
