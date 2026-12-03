import { profile } from "@/data/content";
import { Link } from "@/router";
import { Stagger, StaggerItem } from "@/components/Reveal";

// Each line of the name block rises in, one after another.
const NameBlock = () => (
  <Stagger as="header" stagger={0.07} className="flex flex-col items-start gap-1">
    <StaggerItem as="p" className="text-[20px] font-semibold leading-6">
      <Link to="/" className="transition-opacity hover:opacity-70">
        {profile.name}
      </Link>
    </StaggerItem>
    <StaggerItem as="p" className="meta">
      {profile.role}
    </StaggerItem>
    <StaggerItem as="p" className="meta">
      Portfolio '26
    </StaggerItem>
    {/* Resume link hidden for now
    <StaggerItem className="mt-1">
      <a
        href={profile.resume}
        download="Timilehin Kazeem - Resume"
        className="dashed-underline text-[12px] uppercase leading-normal text-foreground"
      >
        Resume
      </a>
    </StaggerItem> */}
  </Stagger>
);

// Pinned top-left on wide screens.
export const Sidebar = () => (
  <div className="fixed left-6 top-6 z-20 hidden min-[1100px]:block">
    <NameBlock />
  </div>
);

// Same block at the top of the column on smaller screens.
export const MobileHeader = () => (
  <div className="mb-12 min-[1100px]:hidden">
    <NameBlock />
  </div>
);
