import {
  FaJava,
  FaJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDatabase,
  FaServer,
  FaCode,
  FaNetworkWired,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

export const skillCategories = [
  {
    title: "Programming Languages",
    description: "Core languages for software and application development",
    skills: [
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: FaJs },
      { name: "SQL", icon: FaDatabase },
      { name: "Python (Foundational)", icon: FaPython },
    ],
  },
  {
    title: "Frontend Development",
    description: "Modern, responsive, component-driven user interfaces",
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
    ],
  },
  {
    title: "Backend & Databases",
    description: "Server architecture, RESTful services, and data persistence",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaServer },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    title: "Core Concepts & Tools",
    description: "Foundational computer science and modern developer workflow",
    skills: [
      { name: "Data Structures & Algorithms", icon: FaCode },
      { name: "OOPS", icon: FaCode },
      { name: "DBMS", icon: FaDatabase },
      { name: "Operating Systems", icon: FaServer },
      { name: "Computer Networks", icon: FaNetworkWired },
      { name: "Git & GitHub", icon: FaGitAlt },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code", icon: VscVscode },
    ],
  },
];