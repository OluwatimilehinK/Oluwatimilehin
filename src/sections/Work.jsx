import { useEffect, useRef, useState } from "react";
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
        {project.images.map((src) => (
          <div
            key={src}
            className={`group relative shrink-0 overflow-hidden rounded-[24px] bg-card ${
              single ? "w-full" : "w-[85%] sm:w-[480px]"
            } aspect-[610/400]`}
          >
            <div className="absolute inset-x-6 bottom-0 top-8 overflow-hidden rounded-t-[14px] border border-b-0 border-border shadow-2xl shadow-black/30 transition-transform duration-500 ease-out group-hover:-translate-y-2 sm:inset-x-10 sm:top-10">
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        ))}
      </div>
    </a>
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
        <Stagger as="ul" stagger={0.05} className="w-full divide-y divide-border border-y border-border">
          {projects.map((p) => (
            <StaggerItem as="li" key={p.slug}>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-4"
              >
                <span className="min-w-0">
                  <span className="font-semibold">{p.title}</span>{" "}
                  <span className="text-muted-foreground">{p.tagline}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </StaggerItem>
          ))}
        </Stagger>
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
