import { profile, socials } from "@/data/content";
import { Reveal } from "@/components/Reveal";

/* global __BUILD_DATE__ */
const lastUpdated =
  typeof __BUILD_DATE__ !== "undefined"
    ? new Date(__BUILD_DATE__).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      })
    : null;

const Footer = () => (
  <Reveal as="footer" id="contact" className="mt-10 flex w-full flex-col gap-6 rounded-[32px] bg-card p-6">
    <p className="text-[15px] font-medium leading-6">
      Let's build something great. <span className="text-muted-foreground">Have a project in mind? I'd love to hear about it.</span>
    </p>
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-medium">
        <a href={`mailto:${profile.email}`} className="dashed-underline">
          Email
        </a>
        <a href={profile.phoneHref} className="dashed-underline">
          Phone
        </a>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="dashed-underline">
            {s.label === "X" ? "Twitter (X)" : s.label}
          </a>
        ))}
        {/* Resume link hidden for now
        <a href={profile.resume} download="Timilehin Kazeem - Resume" className="dashed-underline">
          Resume
        </a> */}
      </div>
      {lastUpdated && (
        <p className="font-mono text-[13px] font-semibold uppercase opacity-60">Last updated: {lastUpdated}</p>
      )}
      <div className="flex items-center justify-between text-[14px]">
        <p className="font-semibold">©{new Date().getFullYear()} {profile.name}</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-medium transition-opacity hover:opacity-70"
        >
          Back to top
        </button>
      </div>
    </div>
  </Reveal>
);

export default Footer;
