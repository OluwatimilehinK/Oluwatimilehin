import { aboutHeadline, aboutImages, bio, education, experiences, tools } from "@/data/content";

// Rounded frame between story paragraphs; empty until a photo is set in content.js.
const Frame = ({ src }) => (
  <div className="my-6 aspect-[610/212] w-full overflow-hidden rounded-[24px] border border-border">
    {src && <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />}
  </div>
);

// Row with a hairline "leader" running between the label and the date.
const LeaderRow = ({ left, right, className = "" }) => (
  <div className={`flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3 ${className}`}>
    <span className="flex min-w-0 items-baseline gap-2">{left}</span>
    <span aria-hidden="true" className="hidden h-px flex-1 bg-border sm:block" />
    {right && <span className="shrink-0 font-medium tabular-nums">{right}</span>}
  </div>
);

const About = () => (
  <section id="about" className="animate-rise">
    <h1 className="text-[20px] font-semibold leading-[26px]">
      {aboutHeadline.lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
      <span className="mt-1 block text-[15px] font-medium leading-6 text-muted-foreground">
        {aboutHeadline.sub}
      </span>
    </h1>

    {/* Education */}
    <div className="mt-6 flex flex-col gap-4 border-y border-border py-5">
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
    </div>

    {/* Story */}
    <div className="mt-10 flex flex-col gap-8 font-medium">
      {bio.slice(0, 3).map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
      <Frame src={aboutImages[0]} />
      {bio.slice(3).map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
      <Frame src={aboutImages[1]} />
    </div>

    <h2 className="section-title mt-12">My tools</h2>
    <ul className="mt-4 flex flex-wrap gap-3">
      {tools.map((t) => (
        <li
          key={t.name}
          title={t.name}
          className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-border bg-white transition-transform hover:-translate-y-1"
        >
          <img src={t.logo} alt={t.name} loading="lazy" className="h-8 w-8" />
        </li>
      ))}
    </ul>

    <h2 className="section-title mt-20">Past experiences</h2>
    <div className="mt-5 flex flex-col gap-5">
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
              {e.current && <span className="ml-2 text-success">· Now</span>}
            </>
          }
        />
      ))}
    </div>
  </section>
);

export default About;
