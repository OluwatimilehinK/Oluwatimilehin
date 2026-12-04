import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { projects } from "@/data/content";

const ease = [0.22, 1, 0.36, 1];

const Orb = ({ className = "" }) => (
  <span
    aria-hidden="true"
    className={`block h-10 w-10 rounded-full transition-transform duration-700 ${className}`}
    style={{
      background:
        "radial-gradient(circle at 30% 30%, #ffffffcc, transparent 45%), conic-gradient(from 200deg, #93c5fd, #c4b5fd, #f0abfc, #fda4af, #fde68a, #93c5fd)",
    }}
  />
);

// Bottom-left chat launcher (wide screens only; the dock covers smaller ones).
// Hovering it opens a larger card with a prompt, and dims the rest of the page.
const AskCard = ({ onOpen, hidden }) => {
  const [expanded, setExpanded] = useState(false);
  if (hidden) return null;

  const chips = ["Instant replies", `${projects.length} projects`, "React · Next.js"];
  const open = () => {
    setExpanded(false);
    onOpen();
  };

  return (
    <>
      {/* Page dim while the card is open */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none fixed inset-0 z-[25] hidden bg-black/60 min-[1100px]:block"
          />
        )}
      </AnimatePresence>

      <motion.div
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onFocus={() => setExpanded(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setExpanded(false)}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease }}
        className="group fixed bottom-6 left-6 z-30 hidden w-[clamp(260px,calc(50vw-305px-72px),520px)] overflow-hidden rounded-[32px] bg-inverse text-inverse-foreground min-[1100px]:block"
      >
        {/* Top: the launcher itself */}
        <div className="relative">
          <button type="button" onClick={open} className="block w-full p-7 text-left">
            <Orb className="group-hover:rotate-180" />
            <span className="mt-5 block text-[20px] font-medium leading-tight">Ask Timilehin</span>
            <span className="mt-1 block text-[17px] leading-snug opacity-75">
              Got questions about my work? My AI assistant has answers.
            </span>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.button
                type="button"
                aria-label="Close"
                onClick={() => setExpanded(false)}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                className="absolute right-7 top-7 flex h-10 w-10 items-center justify-center rounded-full bg-background text-foreground"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom: slides open on hover */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.5, ease }}
              className="overflow-hidden"
            >
              <div className="rounded-t-[32px] bg-background p-7 text-foreground">
                <motion.ul
                  initial="hidden"
                  animate="shown"
                  variants={{ shown: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
                  className="flex flex-wrap gap-2"
                >
                  {chips.map((c) => (
                    <motion.li
                      key={c}
                      variants={{ hidden: { opacity: 0, y: 8 }, shown: { opacity: 1, y: 0 } }}
                      className="rounded-xl bg-card px-4 py-2 text-[15px] text-muted-foreground"
                    >
                      {c}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <p className="mt-10 font-medium">Curious about my work? I can walk you through it.</p>
                  <button type="button" onClick={open} className="dashed-underline mt-4 font-medium">
                    Ask me anything
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default AskCard;
