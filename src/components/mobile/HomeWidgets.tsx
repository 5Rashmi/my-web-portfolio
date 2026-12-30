import React from "react";
import { FaLaptopCode } from "react-icons/fa6";
import { experienceData } from "../../datas/experience.data";
import { projectsData } from "../../datas/projects.data";
import { resumeData } from "../../datas/resume.data";
import { skillsData } from "../../datas/skills.data";
import ClockWidget from "./ClockWidget";

type Props = {
  onOpen: (name: string) => void;
};

const card =
  "rounded-3xl bg-black/45 text-left text-white backdrop-blur-md shadow-lg";
const label = "text-xs font-medium text-white/70";

const currentJobIndex = Math.max(
  experienceData.findIndex((job) => job.duration.includes("Ongoing")),
  0
);
const currentJob = experienceData[currentJobIndex];

const HomeWidgets: React.FC<Props> = ({ onOpen }) => (
  <div className="mx-auto grid max-w-2xl gap-3 short:gap-2 landscape:max-w-5xl landscape:grid-cols-2">
    <div className="px-1 pb-2 short:pb-0">
      <ClockWidget />
    </div>

    <div className={`${card} flex items-center gap-3 p-4 short:py-2.5`}>
      <button
        onClick={() => onOpen("About Me")}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xl">
          <FaLaptopCode aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block text-lg font-semibold leading-tight">
            Rashmi N
          </span>
          <span className="block text-sm text-white/80">Web Developer</span>
        </span>
      </button>
      <a
        href={resumeData}
        download="Rashmi_Resume.pdf"
        className="shrink-0 rounded-full bg-indigo-500 px-4 py-2.5 text-sm font-medium active:bg-indigo-600"
      >
        Resume
      </a>
    </div>

    <section className={`${card} min-w-0 py-4 short:py-2.5`}>
      <button
        onClick={() => onOpen("Projects")}
        className={`${label} flex w-full justify-between px-4`}
      >
        Projects <span>See all</span>
      </button>
      {/* The next card peeks in from the right to show that this swipes. */}
      <div className="mt-2 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 scroll-px-4 [scrollbar-width:none]">
        {projectsData.map(({ title, type, Icon, description }) => (
          <button
            key={title}
            onClick={() => onOpen(`Projects/${title}`)}
            className="flex w-[86%] shrink-0 snap-start items-center gap-3 rounded-2xl bg-white/10 p-3 text-left active:bg-white/20 md:w-[46%] landscape:w-[86%]"
          >
            <img
              src={Icon}
              alt=""
              className="h-14 w-14 short:h-11 short:w-11 shrink-0 rounded-xl object-cover"
            />
            <span className="min-w-0">
              <span className="block truncate font-semibold">{title}</span>
              <span className="block text-xs text-white/70">{type}</span>
              <span className="mt-1 line-clamp-2 short:hidden text-xs text-white/80">
                {description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>

    <div className="grid grid-cols-2 gap-3">
      <button
        onClick={() => onOpen(`Experience/${currentJobIndex}`)}
        className={`${card} flex flex-col p-4 short:py-3`}
      >
        <span className={label}>Current job</span>
        <span className="mt-2 text-lg font-semibold leading-tight">
          {currentJob.company}
        </span>
        <span className="text-sm text-white/80">{currentJob.jobRole}</span>
        <span className="mt-auto pt-2 text-xs text-white/70">
          {currentJob.duration}
        </span>
      </button>
      <button onClick={() => onOpen("Skills")} className={`${card} flex flex-col p-4 short:py-3`}>
        <span className={label}>Top skills</span>
        <span className="mt-3 grid w-full grid-cols-4 justify-items-center gap-y-3">
          {skillsData.slice(0, 8).map(({ name, Icon, color }) => (
            <Icon key={name} title={name} className={`text-2xl ${color}`} />
          ))}
        </span>
      </button>
    </div>
  </div>
);

export default HomeWidgets;
