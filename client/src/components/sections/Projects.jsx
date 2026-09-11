import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaFolder } from "react-icons/fa";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { projects } from "../../data/projectsData";

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900">
      <Container>
        <SectionTitle
          badge="Featured Work"
          title="Engineering Projects"
          subtitle="Full-stack web applications demonstrating multi-tiered architecture, secure authentication, database schemas, and RESTful API integration."
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-8 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Status Badge & Header */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <FaFolder className="w-4 h-4" />
                  </div>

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

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-100 mt-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-3.5">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 pt-6 border-t border-slate-800/80">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Stack & Architecture
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                <Button
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  GitHub Repository
                </Button>

                {project.ongoing ? (
                  <span className="text-xs font-mono text-slate-500 italic px-2">
                    Actively in progress
                  </span>
                ) : (
                  <Button
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                  >
                    Demo Link
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;