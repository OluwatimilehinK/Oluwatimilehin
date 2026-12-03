import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

// Rises 32px and fades in once, when it scrolls into view.
export const Reveal = ({ as = "div", delay = 0, y = 32, className, children, ...rest }) => {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
};

// A list whose children reveal one after another.
const listVariants = {
  hidden: {},
  shown: (stagger = 0.08) => ({ transition: { staggerChildren: stagger } }),
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const Stagger = ({ as = "div", stagger = 0.08, className, children, ...rest }) => {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      variants={listVariants}
      custom={stagger}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export const StaggerItem = ({ as = "div", className, children, ...rest }) => {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag variants={itemVariants} className={className} {...rest}>
      {children}
    </Tag>
  );
};
