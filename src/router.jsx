// Minimal client-side router: two pages don't need a routing library.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const RouterContext = createContext({ path: "/", navigate: () => {} });

export const Router = ({ children }) => {
  const [path, setPath] = useState(() => window.location.pathname);
  const [navCount, setNavCount] = useState(0);
  const pendingHash = useRef(null);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);
    const next = url.pathname + url.hash;
    if (next !== window.location.pathname + window.location.hash) {
      window.history.pushState({}, "", next);
    }
    pendingHash.current = url.hash.slice(1) || null;
    setPath(url.pathname);
    setNavCount((n) => n + 1);
  }, []);

  // After the new page renders, jump to its #section or to the top.
  useEffect(() => {
    if (navCount === 0) return;
    const id = pendingHash.current;
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0 });
  }, [navCount]);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useRouter = () => useContext(RouterContext);

export const Link = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
};
