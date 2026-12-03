import { motion } from "motion/react";
import { aboutHeadline, aboutImages, bio, education, experiences, tools } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";

// Rounded frame between story paragraphs, filled with a still dot grid
// (inset from the edges) until a photo is set in content.js.
const Frame = ({ src }) => (
  <Reveal className="my-6 aspect-[610/212] w-full overflow-hidden rounded-[24px] border border-border">
    {src ? (
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
    ) : (
      <div
        aria-hidden="true"
        className="h-full w-full"
        style={{
          backgroundImage: "radial-gradient(var(--color-border) 1px, transparent 1.2px)",
          backgroundSize: "18px 18px",
          backgroundPosition: "9px 9px",
          backgroundClip: "content-box",
          padding: "8px",
        }}
      />
    )}
  </Reveal>
);

// Row with a hairline "leader" between the label and the date; the line draws itself in.
const LeaderRow = ({ left, right, className = "" }) => (
  <StaggerItem className={`flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3 ${className}`}>
    <span className="flex min-w-0 items-baseline gap-2">{left}</span>
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="hidden h-px flex-1 origin-left bg-border sm:block"
    />
    {right && <span className="shrink-0 font-medium tabular-nums">{right}</span>}
  </StaggerItem>
);

const About = () => (
  <section id="about">
    <Stagger as="h1" stagger={0.1} className="text-[20px] font-semibold leading-[26px]">
      {aboutHeadline.lines.map((l) => (
        <StaggerItem as="span" key={l} className="block">
          {l}
        </StaggerItem>
      ))}
      <StaggerItem as="span" className="mt-1 block text-[15px] font-medium leading-6 text-muted-foreground">
        {aboutHeadline.sub}
      </StaggerItem>
    </Stagger>

    {/* Education */}
    <Stagger stagger={0.1} className="mt-6 flex flex-col gap-4 border-y border-border py-5">
      {education.map((e) => (
        <LeaderRow
          key={e.title}
          left={
            <>
              <span className="shrink-0 font-semibold">{e.title}</span>
              <span className="truncate text-[13px] text-muted-foreground">{e.place}</span>
            </>
          }
          right={e.period}
        />
      ))}
    </Stagger>

    {/* Story: each paragraph rises in as you scroll to it */}
    <div className="mt-10 flex flex-col gap-8 font-medium">
      {bio.slice(0, 3).map((p) => (
        <Reveal as="p" key={p.slice(0, 32)}>
          {p}
        </Reveal>
      ))}
      <Frame src={aboutImages[0]} />
      {bio.slice(3).map((p) => (
        <Reveal as="p" key={p.slice(0, 32)}>
          {p}
        </Reveal>
      ))}
      <Frame src={aboutImages[1]} />
    </div>

    <Reveal as="h2" className="section-title mt-12">
      My tools
    </Reveal>
    <Stagger as="ul" stagger={0.06} className="mt-4 flex flex-wrap gap-3">
      {tools.map((t) => (
        <StaggerItem
          as="li"
          key={t.name}
          title={t.name}
          className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-border bg-white transition-[translate] hover:-translate-y-1"
        >
          <img src={t.logo} alt={t.name} loading="lazy" className="h-8 w-8" />
        </StaggerItem>
      ))}
    </Stagger>

    <Reveal as="h2" className="section-title mt-20">
      Past experiences
    </Reveal>
    <Stagger stagger={0.1} className="mt-5 flex flex-col gap-5">
      {experiences.map((e) => (
        <LeaderRow
          key={`${e.company}-${e.period}`}
          className="text-foreground/75 transition-colors hover:text-foreground"
          left={
            <>
              <span className="shrink-0 font-semibold">{e.role}</span>
              <span className="truncate text-muted-foreground">{e.company}</span>
            </>
          }
          right={
            <>
              {e.period}
              {/* {e.current && <span className="ml-2 text-success">· Now</span>} */}
            </>
          }
        />
      ))}
    </Stagger>
  </section>
);

export default About;
