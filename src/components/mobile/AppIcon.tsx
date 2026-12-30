import React from "react";
import type { MobileApp } from "../../datas/mobile-apps.data";

type Props = {
  app: MobileApp;
  onOpen: (name: string) => void;
  hideLabel?: boolean;
};

const AppIcon: React.FC<Props> = ({ app, onOpen, hideLabel }) => {
  const { name, Icon, color, href, download } = app;
  const className =
    "flex flex-col items-center gap-1.5 min-w-0 transition active:scale-90";
  const content = (
    <>
      <span
        className={`${color} w-14 h-14 rounded-full flex items-center justify-center text-2xl text-white shadow-lg`}
      >
        <Icon aria-hidden />
      </span>
      {!hideLabel && (
        <span className="max-w-full truncate text-xs text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.9)]">
          {name}
        </span>
      )}
    </>
  );

  if (href) {
    const isWebsite = href.startsWith("http");
    return (
      <a
        href={href}
        download={download}
        target={isWebsite ? "_blank" : undefined}
        rel="noopener noreferrer"
        aria-label={name}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={() => onOpen(name)} aria-label={name} className={className}>
      {content}
    </button>
  );
};

export default AppIcon;
