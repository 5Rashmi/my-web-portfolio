import React, { useRef, useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { allApps } from "../../datas/mobile-apps.data";
import useVerticalSwipe from "../../hooks/useVerticalSwipe";
import AppIcon from "./AppIcon";

type Props = {
  onOpen: (name: string) => void;
  onClose: () => void;
};

const AppDrawer: React.FC<Props> = ({ onOpen, onClose }) => {
  const [search, setSearch] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const swipe = useVerticalSwipe("down", listRef, onClose);

  const apps = allApps.filter(({ name }) =>
    name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div
      {...swipe}
      className="fixed inset-0 bottom-8 z-50 flex flex-col bg-zinc-900/90 text-white backdrop-blur-xl animate-drawer-open"
    >
      <button
        onClick={onClose}
        aria-label="Close all apps"
        className="mx-auto px-8 py-3"
      >
        <span className="block h-1 w-10 rounded-full bg-white/40" />
      </button>
      <label className="mx-4 flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 md:mx-auto md:w-md">
        <FaMagnifyingGlass aria-hidden className="shrink-0 text-white/60" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search apps"
          aria-label="Search apps"
          className="w-full bg-transparent text-base outline-none placeholder:text-white/60"
        />
      </label>
      <div
        ref={listRef}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-6 md:px-12"
      >
        <div className="grid grid-cols-4 md:grid-cols-6 landscape:grid-cols-8 gap-x-2 gap-y-6">
          {apps.map((app) => (
            <AppIcon key={app.name} app={app} onOpen={onOpen} />
          ))}
        </div>
        {apps.length === 0 && (
          <p className="text-center text-white/60">No apps found</p>
        )}
      </div>
    </div>
  );
};

export default AppDrawer;
