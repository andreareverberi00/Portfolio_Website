import { useEffect, useRef } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

interface DailyGamesMenuProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export default function DailyGamesMenu({ mobile = false, onNavigate }: DailyGamesMenuProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const { copy } = useLanguage();

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target) && menuRef.current) {
        menuRef.current.open = false;
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
    onNavigate?.();
  };

  return (
    <details
      ref={menuRef}
      className="group relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuRef.current?.open) {
          menuRef.current.open = false;
          summaryRef.current?.focus();
          event.stopPropagation();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && menuRef.current) {
          menuRef.current.open = false;
        }
      }}
    >
      <summary
        ref={summaryRef}
        className="flex cursor-pointer list-none items-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 [&::-webkit-details-marker]:hidden"
      >
        {copy.nav.dailyGames}
        <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open:rotate-180" />
      </summary>
      <div className={`${mobile ? "mt-2" : "absolute right-0 top-full mt-3 w-56"} space-y-1 rounded-2xl border border-white/10 bg-slate-950 p-2 shadow-xl shadow-black/30`}>
        <Link
          to="/techtimeline"
          onClick={closeMenu}
          className="block rounded-xl px-4 py-3 text-sm text-gray-200 transition-colors hover:bg-violet-500/20 hover:text-white focus-visible:outline focus-visible:outline-violet-400"
        >
          Tech Timeline
        </Link>
        <a
          href="/projects/karma-cannon/index.html"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm text-gray-200 transition-colors hover:bg-violet-500/20 hover:text-white focus-visible:outline focus-visible:outline-violet-400"
        >
          Karma Cannon
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </details>
  );
}
