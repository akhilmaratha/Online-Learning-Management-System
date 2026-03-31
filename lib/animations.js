/**
 * Reusable Framer Motion animation variants
 * Keep animations subtle and performant
 */

// Page transitions - fade + slight slide
export const pageTransitionVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const pageTransitionTransition = {
  duration: 0.4,
  ease: "easeOut",
};

// Container - stagger children animations
export const staggerContainerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// Item - fade + slide for staggered lists
export const staggerItemVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

export const staggerItemTransition = {
  duration: 0.3,
  ease: "easeOut",
};

// Card hover animations
export const cardHoverVariants = {
  initial: { y: 0, boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)" },
  hover: { y: -4, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" },
  tap: { y: -2, scale: 0.99 },
};

// Button animations
export const buttonVariants = {
  initial: { scale: 1 },
  hover: { scale: 1.03 },
  tap: { scale: 0.97 },
};

// Input focus animations
export const inputFocusVariants = {
  initial: { borderColor: "#e2e8f0" },
  focus: { borderColor: "#4f46e5" },
};

// Smooth fade-in for modals/forms
export const modalVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

export const modalTransition = {
  duration: 0.25,
  ease: "easeOut",
};

// Loading spinner animation
export const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// Sidebar slide animation
export const sidebarVariants = {
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 },
};

export const sidebarTransition = {
  duration: 0.25,
  ease: "easeOut",
};

// Navbar animations
export const navbarVariants = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export const navbarTransition = {
  duration: 0.3,
  ease: "easeOut",
};

// Link hover animation
export const linkHoverVariants = {
  initial: { x: 0 },
  hover: { x: 4 },
};

// Smooth color transitions
export const colorTransition = {
  duration: 0.2,
  ease: "easeInOut",
};
