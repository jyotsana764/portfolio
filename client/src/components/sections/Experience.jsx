import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  FaBriefcase,
  FaExternalLinkAlt,
  FaBuilding,
  FaCalendarAlt,
  FaCheck,
} from "react-icons/fa";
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
    technologies: ["Python", "Django", "MySQL", "HTML5", "CSS3", "JavaScript"],
    responsibilities: [
      "Analyzed application requirements and implemented Hospital Management System modules using Python, Django, and MySQL, writing modular code and building secure role-based authentication.",
      "Integrated 6+ responsive frontend modules with backend REST API endpoints for seamless data communication.",
      "Executed end-to-end component testing, bug triage, and SQL database query optimization to enhance CRUD transaction speed and reliability.",
    ],
    certificateUrl: "/Ardent_Internship_Certificate.pdf",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1];

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.4"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const bulletContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.25 },
    },
  };
  const bulletItem = {
    hidden: { opacity: 0, x: -18 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.45, ease: EASE_OUT },
    },
  };
  const techContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0.35 },
    },
  };
  const techItem = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: EASE_OUT },
    },
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900 relative"
    >
      <Container>
        <SectionTitle
          badge="03 — Work History"
          title="Professional Internship Experience"
          subtitle="Practical software engineering experience developing modular full-stack web applications, database schemas, and authenticated backend services."
        />

        <div className="max-w-4xl mx-auto relative">
          {!shouldReduceMotion ? (
            <motion.div
              className="hidden sm:block absolute left-8 top-6 bottom-6 w-[2px] origin-top"
              style={{ scaleY: lineScaleY }}
              aria-hidden="true"
            >
              <div className="w-full h-full bg-gradient-to-b from-cyan-500/60 via-slate-700 to-slate-900" />
            </motion.div>
          ) : (
            <div className="hidden sm:block absolute left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-cyan-500/20 via-slate-800 to-slate-900" />
          )}

          {experienceData.map((item) => (
            <motion.div
              key={item.company}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { y: -3, transition: { duration: 0.2, ease: "easeOut" } }
              }
              className="relative sm:pl-16 group"
            >
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: 0.15, ease: [0.34, 1.4, 0.64, 1] }}
                className="hidden sm:flex absolute left-5 top-7 w-6 h-6 rounded-full bg-slate-950 border-2 border-cyan-400 items-center justify-center -translate-x-1/2 shadow-[0_0_12px_rgba(6,182,212,0.5)] z-10"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
              </motion.div>

              <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-8 hover:border-cyan-500/30 hover:bg-slate-900/70 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                      <FaBriefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
                        {item.type}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-100 mt-0.5">
                        {item.role}
                      </h3>
                      <p className="text-slate-300 font-medium text-sm flex items-center gap-1.5 mt-1">
                        <FaBuilding className="w-3.5 h-3.5 text-slate-400" />
                        {item.company}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-950 text-slate-300 border border-slate-800 sm:self-start">
                    <FaCalendarAlt className="w-3 h-3 text-cyan-400" />
                    {item.duration}
                  </span>
                </div>

                <motion.div
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
                  className="mt-6 p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                      Core Project Handled
                    </span>
                    <p className="text-sm font-semibold text-slate-200 mt-0.5">{item.project}</p>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20 shrink-0">
                    Full Stack Web
                  </span>
                </motion.div>

                <motion.div
                  className="mt-6"
                  variants={bulletContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-20px" }}
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3.5">
                    Engineering Deliverables &amp; Impact
                  </p>
                  <ul className="space-y-3">
                    {item.responsibilities.map((responsibility) => (
                      <motion.li
                        key={responsibility}
                        variants={bulletItem}
                        className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-md bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                          <FaCheck className="w-2.5 h-2.5" />
                        </span>
                        <span>{responsibility}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  className="mt-6 pt-6 border-t border-slate-800/80"
                  variants={techContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-20px" }}
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Technologies Utilized
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((technology) => (
                      <motion.span
                        key={technology}
                        variants={techItem}
                        whileHover={shouldReduceMotion ? {} : { scale: 1.06, y: -1 }}
                        transition={{ duration: 0.15 }}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700 cursor-default"
                      >
                        {technology}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {item.certificateUrl && (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="mt-6 pt-6 border-t border-slate-800/80"
                  >
                    <Button
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                    >
                      <FaExternalLinkAlt className="w-3 h-3" />
                      View Verified Internship Certificate
                    </Button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;
