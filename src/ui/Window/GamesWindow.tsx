import React, { useState } from "react";
import type { WindowProps } from "../../types/windowProps";
import type { GameType } from "../../types/gameType";
import { gamesData } from "../../datas/games.data";
import WindowWrapper from "./WindowWrapper";

const GamesWindow: React.FC<WindowProps> = ({ onClose }) => {
  const [game, setGame] = useState<GameType | null>(null);
  // Games in public/games fit any size. Others need room, or zooming out.
  const isOwnGame = game?.url.startsWith("/");

  return (
    <WindowWrapper title={game ? game.title : "Games"} onClose={onClose}>
      {game ? (
        <div
          className={`flex flex-col h-[min(34rem,calc(100dvh-14rem))] compact:h-full ${
            isOwnGame ? "" : "compact:min-h-[34rem]"
          }`}
        >
          <div className="flex items-center justify-between mb-3 text-sm">
            <button
              onClick={() => setGame(null)}
              className="bg-gray-700 px-3 py-1.5 rounded hover:bg-gray-600"
            >
              ← All games
            </button>
            <a
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded hover:bg-white/10"
            >
              Open full screen ↗
            </a>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden rounded-lg bg-black/40">
            <iframe
              src={game.url}
              title={game.title}
              sandbox="allow-scripts allow-same-origin"
              // So the keyboard controls the game straight away.
              onLoad={(e) => e.currentTarget.focus()}
              className={
                isOwnGame
                  ? "w-full h-full"
                  : "w-[125%] h-[125%] scale-80 origin-top-left compact:w-full compact:h-full compact:scale-100"
              }
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {gamesData.map((g) => (
            <button
              key={g.title}
              onClick={() => setGame(g)}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/10 transition"
            >
              <img src={g.Icon} alt="" className="w-16 h-16 object-contain" />
              <span className="text-sm text-center">{g.title}</span>
            </button>
          ))}
        </div>
      )}
    </WindowWrapper>
  );
};

export default GamesWindow;
