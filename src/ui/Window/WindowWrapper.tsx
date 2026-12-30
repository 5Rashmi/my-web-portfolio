import React, { useRef, useState, type ReactNode } from "react";
import Draggable from "react-draggable";
import { FaArrowLeft } from "react-icons/fa6";
import useIsCompact from "../../hooks/useIsCompact";

type WindowWrapperProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
};

const WindowWrapper: React.FC<WindowWrapperProps> = ({
  title,
  onClose,
  children,
}) => {
  const nodeRef = useRef<HTMLDivElement>(null!);
  const isCompact = useIsCompact();
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);

  if (isCompact) {
    return (
      <div className="fixed inset-0 bottom-8 z-50 flex flex-col bg-zinc-900 text-white animate-app-open">
        <header className="flex items-center gap-1 px-1 py-2">
          <button onClick={onClose} aria-label="Back" className="p-3 text-lg">
            <FaArrowLeft aria-hidden />
          </button>
          <h1 className="truncate text-xl capitalize">{title}</h1>
        </header>
        <main className="flex-1 min-h-0 overflow-y-auto px-4 pt-2 pb-6">
          {children}
        </main>
      </div>
    );
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".title-bar"
      cancel="button"
      disabled={isMaximized}
    >
      <div
        ref={nodeRef}
        className={`z-50 flex flex-col ${
          isMaximized
            ? "fixed top-0 left-0 w-screen h-[calc(100dvh-3rem)] transform-none!"
            : "absolute top-20 left-20 w-[500px]"
        } bg-gray-800 rounded-lg shadow-xl text-white overflow-hidden`}
      >
        <div className="title-bar flex items-center justify-between bg-gradient-to-r from-gray-800 to-gray-600 text-white p-2 px-4 rounded-t-lg shadow-md cursor-move">
          <span className="font-bold">{title}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsMinimized((prev) => {
                  if (!prev) setIsMaximized(false);
                  return !prev;
                });
              }}
              className="w-4 h-4"
            >
              <img src="/icons/ui-icons/minus.png" alt="Minimize" />
            </button>

            <button
              onClick={() => {
                setIsMaximized((prev) => {
                  if (!prev) setIsMinimized(false);
                  return !prev;
                });
              }}
              className="w-4 h-4"
            >
              <img src="/icons/ui-icons/full-screen.png" alt="Maximize" />
            </button>

            <button onClick={onClose} className="w-5 h-5">
              <img src="/icons/ui-icons/delete.png" alt="Close" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <div className="flex-1 min-h-0 overflow-y-auto scrollbar-custom p-4 bg-purple-700/10 backdrop-blur-sm border-t border-purple-500/20">
            {children}
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default WindowWrapper;
