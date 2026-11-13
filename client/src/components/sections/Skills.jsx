import { motion, useReducedMotion } from "framer-motion";
import Container from "../ui/Container";
import { skillCategories } from "../../data/skillsData";

const EASE_OUT = [0.22, 1, 0.36, 1];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  const headingVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };
  const badgeVariants = {
    hidden: { opacity: 0, y: 12, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: EASE_OUT },
    },
  };
  const titleVariants = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE_OUT },
    },
  };
  const subtitleVariants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: EASE_OUT },
    },
  };
  const skillListVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.055, delayChildren: 0.15 },
    },
  };
  const skillItemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.35, ease: EASE_OUT },
    },
  };

  return (
    <section id="skills" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900 relative">
      <Container>
        <motion.div
          className="flex flex-col items-center text-center mb-12 sm:mb-16"
          variants={shouldReduceMotion ? undefined : headingVariants}
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-40px" }}
        >
          <motion.span
            variants={shouldReduceMotion ? undefined : badgeVariants}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            02 — Technical Skills
          </motion.span>
          <motion.h2
            variants={shouldReduceMotion ? undefined : titleVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight mt-3 font-heading"
          >
            Engineering Skills &amp; Technology Stack
          </motion.h2>
          <motion.p
            variants={shouldReduceMotion ? undefined : subtitleVariants}
            className="text-slate-400 text-base sm:text-lg max-w-2xl mt-3.5 leading-relaxed"
          >
            Categorized technical competencies across programming languages, web engineering, system design, databases, and software tools.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: EASE_OUT,
              }}
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
              className="rounded-2xl bg-slate-900/50 border border-slate-800/90 p-6 hover:border-cyan-500/35 hover:bg-slate-900/80 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
                    Category {index + 1}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {category.skills.length} Stack Items
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading text-slate-100 mt-2">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {category.description}
                </p>

                <motion.div
                  className="space-y-2"
                  variants={shouldReduceMotion ? undefined : skillListVariants}
                  initial={shouldReduceMotion ? undefined : "hidden"}
                  whileInView={shouldReduceMotion ? undefined : "show"}
                  viewport={{ once: true, margin: "-20px" }}
                >
                  {category.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        variants={shouldReduceMotion ? undefined : skillItemVariants}
                        whileHover={shouldReduceMotion ? {} : { x: 4 }}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/25 hover:bg-slate-900/60 transition-all duration-200 cursor-default"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 text-base shrink-0 group-hover:border-slate-700">
                            {Icon && <Icon aria-hidden="true" />}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                            {skill.name}
                          </span>
                        </div>
                        {skill.detail && (
                          <span className="text-[10px] font-mono text-slate-400 shrink-0 hidden sm:inline">
                            {skill.detail}
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
