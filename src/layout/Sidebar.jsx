import { profile } from "@/data/content";
import { Link } from "@/router";

const NameBlock = () => (
  <header className="flex flex-col items-start gap-1">
    <p className="text-[20px] font-semibold leading-6">
      <Link to="/" className="transition-opacity hover:opacity-70">
        {profile.name}
      </Link>
    </p>
    <p className="meta">{profile.role}</p>
    <p className="meta">Portfolio '26</p>
    <a
      href={profile.resume}
      download="Timilehin Kazeem - Resume"
      className="dashed-underline mt-1 text-[12px] uppercase leading-normal text-foreground"
    >
      Resume
    </a>
  </header>
);

// Pinned top-left on wide screens.
export const Sidebar = () => (
  <div className="fixed left-6 top-6 z-20 hidden min-[1100px]:block animate-rise">
    <NameBlock />
  </div>
);

// Same block at the top of the column on smaller screens.
export const MobileHeader = () => (
  <div className="mb-12 min-[1100px]:hidden">
    <NameBlock />
  </div>
);
