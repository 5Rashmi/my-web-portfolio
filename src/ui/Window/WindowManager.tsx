import React from "react";
import { windowComponents } from "../../datas/icons.data";

type WindowManagerProps = {
  openWindows: string[];
  closeWindow: (label: string) => void;
};
const WindowManager: React.FC<WindowManagerProps> = ({
  openWindows,
  closeWindow,
}) => {
  return (
    <div className="absolute top-0 left-0 z-30">
      {openWindows.map((label) => {
        const WindowComponent = windowComponents[label];
        if (!WindowComponent) return null;

        return (
          <WindowComponent key={label} onClose={() => closeWindow(label)} />
        );
      })}
    </div>
  );
};

export default WindowManager;
