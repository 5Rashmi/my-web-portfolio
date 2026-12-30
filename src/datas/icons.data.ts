import MyPcWindow from "../ui/Window/MyPcWindow";
import InternetWindow from "../ui/Window/InternetWindow";
import CalendarWindow from "../ui/Window/CalendarWindow";
import type { WindowProps } from "../types/windowProps";
import MusicWindow from "../ui/Window/MusicWindow";
import LikeWindow from "../ui/Window/LikeWindow";
import CalculatorWindow from "../ui/Window/CalculatorWindow";
import BlogWindow from "../ui/Window/BlogWindow";
import GamesWindow from "../ui/Window/GamesWindow";

export const icons = {
    "Rashmi's PC" : 'Hardware/MyComputer1',
    Internet : 'System/Globe',
    Calendar : 'System/Calendar',
    Calculator: 'System/Calc',
    Music : 'Hardware/HeadPhones',
    "Like This": 'Symbols/Favourite2',
    Blog : 'System/Blog',
    Games : 'System/Game_Controllers',
}

// 👇 mapping label to component
export const windowComponents: Record<string, React.FC<WindowProps>> = {
  "Rashmi's PC": MyPcWindow,
  Internet: InternetWindow,
  Calendar: CalendarWindow,
  Calculator: CalculatorWindow,
  Music: MusicWindow,
  "Like This": LikeWindow,
  Blog: BlogWindow,
  Games: GamesWindow,
};