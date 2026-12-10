import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaCode, FaLayerGroup } from "react-icons/fa";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { projects } from "../../data/projectsData";

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900 relative">
      <Container>
        <SectionTitle
          badge="04 — Featured Work"
          title="Product Case Studies & Full-Stack Projects"
          subtitle="Engineered web applications demonstrating multi-tiered architecture, role-based access control, database indexing, and RESTful APIs."
        />

        <div className="space-y-10 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : {
                y: -7,
                rotateX: 1.5,
                rotateY: index % 2 === 0 ? -1.5 : 1.5,
                scale: 1.006,
                transition: { duration: 0.22, ease: "easeOut" },
              }}
              style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
              className="project-3d-card rounded-3xl bg-slate-900/60 border border-slate-800/90 p-6 sm:p-9 hover:border-cyan-500/40 hover:bg-slate-900/90 transition-all duration-300 shadow-xl shadow-black/40 group relative overflow-hidden"
            >
              {/* Subtle Ambient Card Gradient */}
              <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all duration-500" />

              <div className="project-3d-content grid lg:grid-cols-12 gap-8 items-start relative z-10">
                {/* Left Column: Index & Meta (4 cols) */}
                <div className="lg:col-span-4 flex flex-col justify-between h-full border-b lg:border-b-0 lg:border-r border-slate-800/80 pb-6 lg:pb-0 lg:pr-8">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-3xl font-extrabold font-mono text-cyan-400/80">
                        {project.id}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium ${
                          project.ongoing
                            ? "bg-amber-500/10 border border-amber-500/30 text-amber-400"
                            : "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            project.ongoing ? "bg-amber-400" : "bg-emerald-400"
                          }`}
                        ></span>
                        {project.status}
                      </span>
                    </div>

                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                      {project.category}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-50">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm font-medium text-cyan-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Code Repo Actions */}
                  <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    {project.github && (
                      <Button
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                      >
                        <FaGithub className="w-4 h-4" />
                        View Code on GitHub
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline"
                        size="sm"
                      >
                        <FaExternalLinkAlt className="w-3.5 h-3.5" />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>

                {/* Right Column: Case Study Deep Dive (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Problem & Solution Breakdown */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
                      <span className="text-[11px] font-mono text-rose-400 uppercase tracking-wider block mb-1">
                        Challenge / Problem
                      </span>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
                      <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                        Engineered Solution
                      </span>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Detailed Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Implementation Features */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                      <FaLayerGroup className="w-3.5 h-3.5 text-cyan-400" />
                      Key Platform Features
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {project.keyFeatures.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs text-slate-200"
                        >
                          <FaCheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  {project.technologies.length > 0 && (
                  <div className="pt-4 border-t border-slate-800/80">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2.5 flex items-center gap-1.5">
                      <FaCode className="w-3.5 h-3.5 text-cyan-400" />
                      Technologies & Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
