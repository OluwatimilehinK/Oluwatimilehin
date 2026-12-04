import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, LayoutList, Rows3 } from "lucide-react";
import { projects } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

const ROW_H = 20; // px per digit in the rolling counter

// Left-side "1/6" pill with rolling digits, tick marks and a hover list of projects.
const Counter = ({ active }) => (
  <div className="absolute left-[-88px] top-0 hidden h-full w-12 xl:block">
    <div className="sticky top-[88px] z-20 flex w-12 flex-col items-center gap-4">
      <div
        role="status"
        aria-live="polite"
        aria-label={`Project ${active + 1} of ${projects.length}`}
        className="flex w-full items-center justify-center rounded-full bg-card px-2.5 py-1"
      >
        <span className="inline-flex text-[14px] font-medium leading-5 tabular-nums" aria-hidden="true">
          <span className="h-5 overflow-hidden">
            <span
              className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateY(-${active * ROW_H}px)` }}
            >
              {projects.map((_, i) => (
                <span key={i} className="block h-5">
                  {i + 1}
                </span>
              ))}
            </span>
          </span>
          /{projects.length}
        </span>
      </div>

      <div className="group/anchor relative flex w-12 justify-center">
        <span className="flex w-4 flex-col items-center gap-[15px]" aria-hidden="true">
          {projects.map((p, i) => (
            <span
              key={p.slug}
              className={`border-b transition-all duration-300 ${
                i === active ? "w-4 border-border-strong" : "w-2 border-border"
              }`}
            />
          ))}
        </span>
        <div className="invisible absolute left-0 top-0 z-20 w-[180px] origin-top-left scale-95 overflow-hidden rounded-2xl border border-border bg-background p-3 opacity-0 transition-all duration-300 group-hover/anchor:visible group-hover/anchor:scale-100 group-hover/anchor:opacity-100 group-focus-within/anchor:visible group-focus-within/anchor:scale-100 group-focus-within/anchor:opacity-100">
          <div className="flex flex-col gap-1">
            {projects.map((p, i) => (
              <a
                key={p.slug}
                href={`#work-${p.slug}`}
                className={`truncate rounded-lg px-2 py-1 text-[15px] font-medium transition-colors hover:bg-card ${
                  i === active ? "bg-card" : ""
                }`}
              >
                {p.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Details = ({ project }) => (
  <Reveal delay={0.15} className="flex w-full flex-col gap-2 min-[1440px]:absolute min-[1440px]:left-[650px] min-[1440px]:top-0 min-[1440px]:w-[320px]">
    <a href={project.link} target="_blank" rel="noopener noreferrer" className="self-start">
      <span className="inline-flex items-center gap-1.5">
        <span className="dashed-underline text-[20px] font-semibold leading-[26px]">{project.title}</span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
      </span>
    </a>
    <p className="text-muted-foreground">{project.tags.join(" · ")}</p>
    <p className="font-medium">{project.description}</p>
    <div className="mt-1 flex gap-5 text-[14px] font-medium">
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="dashed-underline">
        Live site
      </a>
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="dashed-underline">
          Source code
        </a>
      )}
    </div>
  </Reveal>
);

// Open-laptop mockup drawn in CSS: dark bezel with a camera, the screenshot as
// the screen, and an aluminium base with a thumb notch. Sizes are in % so it
// scales with the card.
const Glow = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-60"
    style={{ background: "radial-gradient(60% 55% at 50% 45%, rgb(148 163 184 / 0.14), transparent 70%)" }}
  />
);

// Tablet / phone: one dark bezel around the screen. Height-driven so it always fits
// the card; the screen takes the screenshot's own shape, so nothing is cut or boxed.
const Handheld = ({ src, ratio, phone }) => (
  <div className="absolute inset-0 flex items-center justify-center">
    <Glow />
    <div
      className={`relative border border-[#3a3a40] bg-[#0b0b0d] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 ${
        phone ? "h-[86%] rounded-[32px] p-[7px]" : "h-[80%] rounded-[20px] p-[10px]"
      }`}
    >
      <div
        className={`relative h-full overflow-hidden bg-black ${phone ? "rounded-[25px]" : "rounded-[10px]"}`}
        style={{ aspectRatio: ratio }}
      >
        <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        {phone && (
          <span aria-hidden="true" className="absolute left-1/2 top-[2%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        )}
      </div>
      {!phone && (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[4px] h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#2a2a30]"
        />
      )}
    </div>
  </div>
);

// Picks the frame from the screenshot's shape (or `device` in content.js):
// wide → laptop, squarish → tablet, tall → phone.
const deviceFor = (ratio) => (ratio >= 1.6 ? "laptop" : ratio >= 0.9 ? "tablet" : "phone");

const Device = ({ image }) => {
  const { src, device } = typeof image === "string" ? { src: image } : image;
  const [ratio, setRatio] = useState(null);

  useEffect(() => {
    let live = true;
    const img = new Image();
    img.onload = () => live && setRatio(img.naturalWidth / img.naturalHeight);
    img.src = src;
    return () => {
      live = false;
    };
  }, [src]);

  if (!ratio) return null; // card background shows until the size is known
  const kind = device ?? deviceFor(ratio);
  if (kind === "laptop") return <Laptop src={src} />;
  return <Handheld src={src} ratio={ratio} phone={kind === "phone"} />;
};

const Laptop = ({ src }) => (
  <div className="absolute inset-0 flex items-center justify-center">
    <Glow />
    <div className="relative w-[78%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
      {/* lid */}
      <div className="relative rounded-t-[14px] rounded-b-[4px] border border-[#3a3a40] bg-[#0b0b0d] p-[2.2%] pt-[3%] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[1.1%] h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#2a2a30] ring-1 ring-[#3a3a40]"
        />
        {/* screen matches the screenshots' ~2:1 shape; object-contain keeps the whole image visible */}
        <div className="aspect-[1900/970] overflow-hidden rounded-[3px] bg-black">
          <img src={src} alt="" loading="lazy" className="h-full w-full object-contain" />
        </div>
      </div>
      {/* base */}
      <div
        className="relative -mx-[9%] h-[14px] rounded-b-[14px] rounded-t-[2px] sm:h-[16px]"
        style={{ background: "linear-gradient(to bottom, #55555c, #2a2a2f 55%, #18181b)" }}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[5px] w-[16%] -translate-x-1/2 rounded-b-[6px] bg-[#1c1c20]"
        />
      </div>
      {/* contact shadow */}
      <div aria-hidden="true" className="absolute -bottom-3 -left-[6%] -right-[6%] -z-[1] h-4 rounded-[50%] bg-black/40 blur-md" />
    </div>
  </div>
);

const Gallery = ({ project }) => {
  const single = project.images.length === 1;
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden="true"
      tabIndex={-1}
      className="block w-full"
    >
      <div className="no-scrollbar flex w-full gap-3 overflow-x-auto overscroll-x-contain">
        {project.images.map((image) => (
          <div
            key={image.src ?? image}
            className={`group relative shrink-0 overflow-hidden rounded-[24px] bg-card ${
              single ? "w-full" : "w-[85%] sm:w-[480px]"
            } aspect-[610/400]`}
          >
            <Device image={image} />
          </div>
        ))}
      </div>
    </a>
  );
};

// Collapsed view: one line per project. Hovering a row dims the others and slides a
// preview card (title, tagline, screenshot) to sit beside it, on wide screens.
const WorkList = () => {
  const [hovered, setHovered] = useState(null);

  const p = hovered === null ? null : projects[hovered];
  const first = p && (typeof p.images[0] === "string" ? p.images[0] : p.images[0].src);

  return (
    <div className="relative w-full" onMouseLeave={() => setHovered(null)}>
      <Stagger as="ul" stagger={0.05} className="flex w-full flex-col gap-1">
        {projects.map((proj, i) => {
          const dim = hovered !== null && hovered !== i;
          return (
            <StaggerItem
              as="li"
              key={proj.slug}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
            >
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 py-2.5 transition-opacity duration-300 ${dim ? "opacity-35" : ""}`}
              >
                <span className="dashed-underline shrink-0 font-semibold">{proj.title}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
                <span className="hidden shrink-0 text-muted-foreground sm:inline">{proj.tags[0]}</span>
              </a>
            </StaggerItem>
          );
        })}
      </Stagger>

      {/* Preview card: stays centred beside the list; only its content changes */}
      <div className="pointer-events-none absolute left-[640px] top-1/2 hidden w-[min(380px,calc(50vw-305px-56px))] -translate-y-1/2 min-[1280px]:block">
      <AnimatePresence>
        {p && (
          <motion.div
            key="preview"
            aria-hidden="true"
            initial={{ opacity: 0, x: -16, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="origin-left overflow-hidden rounded-[28px] bg-card"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="px-5 py-4">
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-[14px] leading-5 text-muted-foreground">{p.tagline}</p>
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-[28px] bg-white">
                  <img src={first} alt="" className="h-full w-full object-cover object-top" />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
};

const Work = () => {
  const [active, setActive] = useState(0);
  const [listMode, setListMode] = useState(false);
  const rowsRef = useRef(null);

  useEffect(() => {
    const rows = rowsRef.current?.querySelectorAll("[data-row-index]");
    if (!rows?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(Number(hit.target.dataset.rowIndex));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    rows.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, [listMode]);

  return (
    <section id="work" className="mt-20 flex flex-col items-start gap-4 scroll-mt-4 md:scroll-mt-8">
      {/* Sticky, blurred section bar spanning the viewport */}
      <div className="sticky top-0 z-30 mx-[calc(50%-50vw)] -mb-4 -mt-4 w-screen bg-background/70 pb-4 pt-4 backdrop-blur-[32px] md:-mt-8 md:pt-8">
        <Reveal delay={0.3} className="mx-auto flex w-full items-center justify-between px-6 md:w-[610px] md:px-0">
          <h2 className="section-title">Work</h2>
          <button
            type="button"
            onClick={() => setListMode((m) => !m)}
            aria-label={listMode ? "Show work as gallery" : "Collapse work to list"}
            title={listMode ? "Gallery view" : "List view"}
            className="text-foreground transition-opacity hover:opacity-70"
          >
            {listMode ? <Rows3 className="h-5 w-5" strokeWidth={1.75} /> : <LayoutList className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </Reveal>
      </div>

      {listMode ? (
        <WorkList />
      ) : (
        <div ref={rowsRef} className="relative flex w-full flex-col gap-20">
          <Counter active={active} />
          {projects.map((p, i) => (
            <div
              key={p.slug}
              id={`work-${p.slug}`}
              data-row-index={i}
              className="scroll-mt-14 md:scroll-mt-[72px]"
            >
              <div className="relative flex w-full flex-col gap-6">
                <Reveal>
                  <Gallery project={p} />
                </Reveal>
                <Details project={p} />
              </div>
            </div>
          ))}
        </div>
      )}

      <Reveal className="mt-8">
      <a
        href="https://github.com/OluwatimilehinK?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className="dashed-underline text-[14px] font-medium"
      >
        More on GitHub
      </a>
      </Reveal>
    </section>
  );
};

export default Work;
