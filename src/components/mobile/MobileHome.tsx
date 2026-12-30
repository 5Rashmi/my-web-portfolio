import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronUp } from "react-icons/fa6";
import { dockApps } from "../../datas/mobile-apps.data";
import useVerticalSwipe from "../../hooks/useVerticalSwipe";
import AppDrawer from "./AppDrawer";
import AppIcon from "./AppIcon";
import HomeWidgets from "./HomeWidgets";
import MobileAppView from "./MobileApps";

type Props = {
  setBg: (bg: string) => void;
};

const DRAWER = "All apps";

const MobileHome: React.FC<Props> = ({ setBg }) => {
  // Open apps live in the browser history, so the phone's Back button closes them.
  const location = useLocation();
  const navigate = useNavigate();
  const openApps: string[] = location.state?.openApps ?? [];

  const openApp = (name: string) =>
    navigate("/", { state: { openApps: [...openApps, name] } });
  // An app opened from the drawer takes its place, so Back goes home.
  const openFromDrawer = (name: string) =>
    navigate("/", {
      replace: true,
      state: { openApps: [...openApps.slice(0, -1), name] },
    });
  const goBack = () => navigate(-1);
  const goHome = () => {
    if (openApps.length) navigate(-openApps.length);
  };

  const widgetsRef = useRef<HTMLDivElement>(null);
  const swipe = useVerticalSwipe("up", widgetsRef, () => openApp(DRAWER));

  return (
    <div className="flex h-dvh flex-col">
      <div
        {...swipe}
        inert={openApps.length > 0}
        className="flex flex-1 min-h-0 flex-col bg-gradient-to-b from-black/30 via-transparent to-black/50"
      >
        <div
          ref={widgetsRef}
          className="flex-1 min-h-0 overflow-y-auto px-4 pt-8 pb-2 short:pt-4 [scrollbar-width:none]"
        >
          <HomeWidgets onOpen={openApp} />
        </div>

        <button
          onClick={() => openApp(DRAWER)}
          className="mx-auto flex flex-col items-center px-8 py-1.5 text-xs text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.9)]"
        >
          <FaChevronUp aria-hidden className="motion-safe:animate-bounce" />
          All apps
        </button>

        <div className="mx-4 mb-3 grid grid-cols-4 rounded-3xl bg-white/15 py-3 backdrop-blur-md md:mx-auto md:w-md short:py-1.5">
          {dockApps.map((app) => (
            <AppIcon key={app.name} app={app} onOpen={openApp} hideLabel />
          ))}
        </div>
      </div>

      {openApps.map((name, index) =>
        name === DRAWER ? (
          <AppDrawer key={DRAWER} onOpen={openFromDrawer} onClose={goBack} />
        ) : (
          <MobileAppView
            key={index + name}
            name={name}
            onOpen={openApp}
            onClose={goBack}
            setBg={setBg}
          />
        )
      )}

      <nav className="relative flex h-8 shrink-0 items-center justify-center bg-black text-white">
        {openApps.length > 0 && (
          <button
            onClick={goBack}
            aria-label="Back"
            className="absolute left-0 h-full px-8 text-sm"
          >
            <FaChevronLeft aria-hidden />
          </button>
        )}
        <button onClick={goHome} aria-label="Home" className="h-full px-6">
          <span className="block h-1 w-28 rounded-full bg-white" />
        </button>
      </nav>
    </div>
  );
};

export default MobileHome;
