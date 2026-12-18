import { motion } from 'framer-motion';
import '../styles/Card.css';

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const cardItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Card({ children, className = '', as = 'article', staggered = false }) {
  const MotionTag = motion[as] || motion.article;

  return (
    <MotionTag
      className={`card ${className}`.trim()}
      variants={staggered ? cardItemVariants : undefined}
      initial={staggered ? undefined : { opacity: 0, y: 20 }}
      whileInView={staggered ? undefined : { opacity: 1, y: 0 }}
      viewport={staggered ? undefined : { once: true, amount: 0.15 }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }}
    >
      {children}
    </MotionTag>
  );
}
