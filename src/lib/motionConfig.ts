export const motionConfig = {
  section: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 100,
      duration: 0.8,
    },
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6 },
  },
  bullet: {
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 200,
    },
  },
  slide: {
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: {
      type: 'cubic-bezier',
      duration: 0.7,
    },
  },
}

export const easing = {
  tactical: [0.31, 0.49, 0.25, 1],
}
