import type { GameType } from "../types/gameType";

// To add a game, either link to one that is already online, or put it in
// public/games/<name>/ and make its page fit any screen size.
export const gamesData: GameType[] = [
  {
    title: "Snake",
    Icon: "/games/snake/icon.svg",
    url: "/games/snake/index.html",
  },
  {
    title: "Memory Match",
    Icon: "/games/memory/icon.svg",
    url: "/games/memory/index.html",
  },
  {
    title: "2048",
    Icon: "/games/2048/icon.svg",
    url: "/games/2048/index.html",
  },
  {
    title: "Tic-Tac-Toe",
    Icon: "/icons/project-logos/tic-tac-toe.png",
    url: "https://5rashmi.github.io/tic-tac-toe/src/",
  },
];
