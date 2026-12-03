import { intro, profile } from "@/data/content";

const NigeriaFlag = () => (
  <svg viewBox="0 0 3 2" className="h-3.5 w-5 overflow-hidden rounded-[2px]" aria-hidden="true">
    <rect width="3" height="2" fill="#008751" />
    <rect x="1" width="1" height="2" fill="#ffffff" />
  </svg>
);

const Intro = () => (
  <section id="top" className="flex scroll-mt-40 flex-col items-start gap-6 animate-rise">
    <h1 className="sr-only">{profile.name}: {profile.role} portfolio</h1>
    <p className="font-medium leading-[1.5]">{intro}</p>
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <span className="meta inline-flex items-center gap-2">
        <NigeriaFlag />
        {profile.location}
      </span>
      <span className="meta inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        Available for work
      </span>
    </div>
  </section>
);

export default Intro;
