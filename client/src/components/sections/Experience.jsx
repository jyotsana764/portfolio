import { motion, useReducedMotion } from "framer-motion";
import { FaBriefcase, FaExternalLinkAlt } from "react-icons/fa";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

const experienceData = [
  {
    role: "Full Stack Intern",
    company: "Ardent Computech Pvt. Ltd.",
    type: "Internship",
    duration: "June 2023 – July 2023",
    project: "Hospital Management System",
    technologies: [
      "Python",
      "Django",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    responsibilities: [
      "Analyzed requirements and implemented Hospital Management System modules using Python, Django, and MySQL, writing testable code and building secure role-based authentication for doctors, patients, and administrators.",
      "Integrated 6+ frontend modules with backend APIs for reliable data communication.",
      "Performed end-to-end testing, bug triage, and database query optimization to improve CRUD transaction performance and application stability.",
    ],
    certificateUrl: "/Ardent_Internship_Certificate.pdf",
  },
];

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900">
      <Container>
        <SectionTitle
          badge="Work History"
          title="Professional Experience"
          subtitle="Practical software engineering experience developing modular full-stack web applications, database schemas, and authenticated backend services."
        />

        <div className="max-w-4xl mx-auto">
          {experienceData.map((item, index) => (
            <motion.div
              key={item.company + index}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-8 hover:border-slate-700 transition-all duration-200"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-1">
                    <FaBriefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">
                      {item.role}
                    </h3>
                    <p className="text-cyan-400 font-medium text-sm sm:text-base mt-0.5">
                      {item.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:self-start">
                  <span className="text-xs font-mono px-3 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                    {item.duration}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    {item.type}
                  </span>
                </div>
              </div>

              {/* Project Focus */}
              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Project Handled
                </p>
                <p className="text-base font-semibold text-slate-200 mt-1">
                  {item.project}
                </p>
              </div>

              {/* Quantified Responsibilities */}
              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Key Responsibilities & Contributions
                </p>
                <ul className="space-y-3">
                  {item.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0"></span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-6 pt-6 border-t border-slate-800/80">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Technologies Utilized
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Certificate Action */}
              {item.certificateUrl && (
                <div className="mt-6 pt-6 border-t border-slate-800/80 flex items-center justify-start">
                  <Button
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                  >
                    <FaExternalLinkAlt className="w-3 h-3" />
                    View Verified Certificate
                  </Button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;