import { motion } from "motion/react";
import { Home, MessageSquareMore, User } from "lucide-react";
import { Link, useRouter } from "@/router";

// Floating bottom navigation: separate round buttons joined by a pill behind them.
const Dock = ({ onOpenChat, chatOpen }) => {
  const { path } = useRouter();
  const current = chatOpen ? "chat" : path.startsWith("/about") ? "about" : "home";

  const items = [
    { id: "home", label: "Home", icon: Home, to: "/" },
    { id: "about", label: "About", icon: User, to: "/about" },
    { id: "chat", label: "Ask AI", icon: MessageSquareMore, onClick: onOpenChat },
  ];

  return (
    <>
      {/* Soft fade so the dock reads over content */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/2 z-20 h-[156px] w-full -translate-x-1/2 bg-gradient-to-t from-background to-transparent opacity-80 md:w-[610px]"
      />
      <nav
        aria-label="Main navigation"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative flex items-center gap-0.5"
        >
          <div className="absolute left-1/2 top-1/2 h-10 w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-card" />
          {items.map(({ id, label, icon: Icon, to, onClick }) => {
            const isActive = current === id;
            const cls = `relative flex items-center justify-center rounded-full p-4 transition-colors ${
              isActive ? "bg-inverse text-inverse-foreground" : "bg-background text-muted-foreground hover:text-foreground"
            }`;
            const icon = <Icon className="h-5 w-5" strokeWidth={1.75} />;
            const shared = { "aria-label": label, className: cls };
            return (
              <div key={id} className="group relative z-[1] rounded-full bg-card p-0.5">
                <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-inverse px-2 py-1 text-[14px] font-medium leading-normal text-inverse-foreground opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 md:block">
                  {label}
                </span>
                {to ? (
                  <Link to={to} aria-current={isActive ? "page" : undefined} {...shared}>
                    {icon}
                  </Link>
                ) : (
                  <button type="button" onClick={onClick} aria-expanded={isActive} {...shared}>
                    {icon}
                  </button>
                )}
              </div>
            );
          })}
        </motion.div>
      </nav>
    </>
  );
};

export default Dock;
