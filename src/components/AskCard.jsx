import { motion } from "motion/react";

// Bottom-left chat launcher (wide screens only; the dock covers smaller ones).
const AskCard = ({ onOpen, hidden }) => {
  if (hidden) return null;
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-6 left-6 z-30 hidden w-[clamp(260px,calc(50vw-305px-72px),520px)] rounded-[32px] bg-inverse p-7 text-left text-inverse-foreground transition-[translate] duration-300 hover:-translate-y-1 min-[1100px]:block"
    >
      <span
        aria-hidden="true"
        className="block h-10 w-10 rounded-full transition-transform duration-700 group-hover:rotate-180"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #ffffffcc, transparent 45%), conic-gradient(from 200deg, #93c5fd, #c4b5fd, #f0abfc, #fda4af, #fde68a, #93c5fd)",
        }}
      />
      <span className="mt-5 block text-[20px] font-medium leading-tight">Ask Timilehin</span>
      <span className="mt-1 block text-[17px] leading-snug opacity-75">
        Got questions about my work? My AI assistant has answers.
      </span>
    </motion.button>
  );
};

export default AskCard;
