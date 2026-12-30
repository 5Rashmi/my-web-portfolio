import type { IconType } from "react-icons";
import {
  FaBlog,
  FaBriefcase,
  FaCalculator,
  FaCalendarDays,
  FaChrome,
  FaCode,
  FaFileArrowDown,
  FaFolder,
  FaGamepad,
  FaGear,
  FaGithub,
  FaGraduationCap,
  FaHeart,
  FaLaptopCode,
  FaLinkedinIn,
  FaMessage,
  FaMusic,
  FaUser,
} from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { resumeData } from "./resume.data";

export type MobileApp = {
  name: string;
  Icon: IconType;
  color: string;
  // Apps with a link leave the site; the rest open inside it.
  href?: string;
  download?: string;
};

export const dockApps: MobileApp[] = [
  { name: "Messages", Icon: FaMessage, color: "bg-blue-500" },
  { name: "Internet", Icon: FaChrome, color: "bg-teal-600" },
  { name: "Music", Icon: FaMusic, color: "bg-pink-600" },
  { name: "Games", Icon: FaGamepad, color: "bg-violet-600" },
];

// Everything in the app drawer, in this order.
export const allApps: MobileApp[] = [
  { name: "About Me", Icon: FaUser, color: "bg-indigo-500" },
  { name: "Projects", Icon: FaCode, color: "bg-fuchsia-600" },
  { name: "Experience", Icon: FaBriefcase, color: "bg-amber-600" },
  { name: "Skills", Icon: FaLaptopCode, color: "bg-cyan-600" },
  { name: "Education", Icon: FaGraduationCap, color: "bg-emerald-600" },
  {
    name: "Resume",
    Icon: FaFileArrowDown,
    color: "bg-red-500",
    href: resumeData,
    download: "Rashmi_Resume.pdf",
  },
  {
    name: "GitHub",
    Icon: FaGithub,
    color: "bg-neutral-900",
    href: "https://github.com/5Rashmi",
  },
  {
    name: "LinkedIn",
    Icon: FaLinkedinIn,
    color: "bg-sky-700",
    href: "https://www.linkedin.com/in/rashmi-n-899355285/",
  },
  { name: "Like This", Icon: FaHeart, color: "bg-rose-500" },
  { name: "Blog", Icon: FaBlog, color: "bg-orange-500" },
  { name: "Calendar", Icon: FaCalendarDays, color: "bg-blue-600" },
  { name: "Calculator", Icon: FaCalculator, color: "bg-slate-600" },
  { name: "Rashmi's PC", Icon: FaFolder, color: "bg-yellow-600" },
  {
    name: "Gmail",
    Icon: SiGmail,
    color: "bg-red-600",
    href: "mailto:rr456rashmi@gmail.com",
  },
  { name: "Settings", Icon: FaGear, color: "bg-zinc-600" },
  ...dockApps,
];
