import React from "react";
import { FaLaptopCode } from "react-icons/fa";
import { windowComponents } from "../../datas/icons.data";
import { educationData } from "../../datas/education.data";
import { experienceData } from "../../datas/experience.data";
import { projectsData } from "../../datas/projects.data";
import { resumeData } from "../../datas/resume.data";
import { skillsData } from "../../datas/skills.data";
import EducationFile from "../thisPc/Education";
import ExperienceCard from "../../ui/cards/ExperienceCard";
import ProjectIconCard from "../../ui/cards/ProjectIconCard";
import ExperienceWindow from "../../ui/Window/ExperienceWindow";
import MessageWindow from "../../ui/Window/MessageWindow";
import ProjectWindow from "../../ui/Window/ProjectWindow";
import SettingsWindow from "../../ui/Window/SettingsWindow";
import WindowWrapper from "../../ui/Window/WindowWrapper";

type Props = {
  name: string;
  onOpen: (name: string) => void;
  onClose: () => void;
  setBg: (bg: string) => void;
};

const AboutApp = () => (
  <div className="flex flex-col items-center gap-4 pt-8 text-center">
    <div className="w-24 h-24 rounded-full bg-indigo-500 flex items-center justify-center text-4xl">
      <FaLaptopCode aria-hidden />
    </div>
    <div>
      <h2 className="text-2xl font-semibold">Rashmi N</h2>
      <p className="text-white/80">Web Developer</p>
      <p className="mt-1 text-sm text-white/60">React • JavaScript • Frontend</p>
    </div>
    <p className="text-sm text-white/60">Passionate Coder 🚀 Always Exploring</p>
    <a
      href={resumeData}
      download="Rashmi_Resume.pdf"
      className="mt-2 rounded-full bg-indigo-500 px-6 py-3 font-medium active:bg-indigo-600"
    >
      Download resume
    </a>
  </div>
);

const SkillsApp = () => (
  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
    {skillsData.map(({ name, Icon, color }) => (
      <div
        key={name}
        className="flex flex-col items-center gap-2 rounded-2xl bg-white/5 p-4 text-center text-xs"
      >
        <Icon className={`text-3xl ${color}`} aria-hidden />
        {name}
      </div>
    ))}
  </div>
);

// Details opened from a list, e.g. "Projects/AuraVerse", so Back returns to the list.
const MobileAppView: React.FC<Props> = ({ name, onOpen, onClose, setBg }) => {
  const [app, detail] = name.split("/");

  if (app === "Messages") return <MessageWindow onClose={onClose} />;
  if (app === "Settings")
    return <SettingsWindow setBg={setBg} onClose={onClose} />;

  if (detail) {
    const project = projectsData.find((p) => p.title === detail);
    if (app === "Projects" && project)
      return <ProjectWindow project={project} onClose={onClose} />;
    const experience = experienceData[Number(detail)];
    if (app === "Experience" && experience)
      return <ExperienceWindow experience={experience} onClose={onClose} />;
    return null;
  }

  const WindowComponent = windowComponents[app];
  if (WindowComponent) return <WindowComponent onClose={onClose} />;

  return (
    <WindowWrapper title={app} onClose={onClose}>
      {app === "About Me" && <AboutApp />}
      {app === "Skills" && <SkillsApp />}
      {app === "Projects" && (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-y-4 justify-items-center">
          {projectsData.map((p) => (
            <ProjectIconCard
              key={p.title}
              title={p.title}
              Icon={p.Icon}
              type={p.type}
              onClick={() => onOpen(`Projects/${p.title}`)}
            />
          ))}
        </div>
      )}
      {app === "Experience" && (
        <div className="grid sm:grid-cols-2 gap-3">
          {experienceData.map((item, index) => (
            <ExperienceCard
              key={index}
              data={item}
              onClick={() => onOpen(`Experience/${index}`)}
            />
          ))}
        </div>
      )}
      {app === "Education" && (
        <div className="grid sm:grid-cols-2 gap-3">
          {educationData.map((item) => (
            <div key={item.instutionName} className="rounded-2xl bg-white/5">
              <EducationFile data={item} />
            </div>
          ))}
        </div>
      )}
    </WindowWrapper>
  );
};

export default MobileAppView;
