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
    id: "languages",
    title: "Programming Languages",
    description: "Core languages for application development & algorithmic problem solving",
    skills: [
      { name: "Java", icon: FaJava, detail: "DSA & OOP Focus" },
      { name: "JavaScript", icon: FaJs, detail: "ES6+ & Async" },
      { name: "SQL", icon: FaDatabase, detail: "Relational Queries" },
      { name: "Python", icon: FaPython, detail: "Foundational & Scripting" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Modern, responsive, component-driven user interface development",
    skills: [
      { name: "React.js", icon: FaReact, detail: "Hooks & Component State" },
      { name: "Tailwind CSS", icon: SiTailwindcss, detail: "Utility-first Design" },
      { name: "HTML5", icon: FaHtml5, detail: "Semantic Web" },
      { name: "CSS3", icon: FaCss3Alt, detail: "Flexbox & Grid Layouts" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Database",
    description: "Server architecture, RESTful services, and persistence layers",
    skills: [
      { name: "Node.js", icon: FaNodeJs, detail: "Event-driven Runtime" },
      { name: "Express.js", icon: SiExpress, detail: "Backend Routing" },
      { name: "REST APIs", icon: FaServer, detail: "JSON Endpoints" },
      { name: "MongoDB", icon: SiMongodb, detail: "NoSQL Collections" },
      { name: "MySQL", icon: SiMysql, detail: "Relational Schemas" },
    ],
  },
  {
    id: "corecs",
    title: "Core CS",
    description: "Fundamental computer science disciplines and algorithm design",
    skills: [
      { name: "Data Structures & Algorithms", icon: FaCode, detail: "LeetCode Practice" },
      { name: "Object Oriented Programming (OOPS)", icon: FaCode, detail: "Modular Systems" },
      { name: "Database Management Systems (DBMS)", icon: FaDatabase, detail: "ACID & Indexing" },
      { name: "Operating Systems", icon: FaServer, detail: "Processes & Concurrency" },
      { name: "Computer Networks", icon: FaNetworkWired, detail: "HTTP & Protocols" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Modern developer workflow, version control, and API testing",
    skills: [
      { name: "Git & GitHub", icon: FaGitAlt, detail: "Version Control" },
      { name: "Postman", icon: SiPostman, detail: "API Testing & Inspection" },
      { name: "VS Code", icon: VscVscode, detail: "Primary IDE Workflow" },
    ],
  },
];