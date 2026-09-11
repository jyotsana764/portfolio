import { motion, useReducedMotion } from "framer-motion";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import { skillCategories } from "../../data/skillsData";

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  const cardVariant = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: i * 0.08, ease: "easeOut" },
    }),
  };

  return (
    <section id="skills" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900">
      <Container>
        <SectionTitle
          badge="Technical Expertise"
          title="Skills & Technology Stack"
          subtitle="Core programming languages, modern frontend libraries, backend architectures, databases, and foundational computer science disciplines."
        />

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={cardVariant}
              className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-8 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold font-heading text-slate-100">
                    {category.title}
                  </h3>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                    {category.skills.length} Items
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 mb-6">
                  {category.description}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  {category.skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900 text-slate-200 transition-colors"
                      >
                        <span className="text-cyan-400 text-base shrink-0">
                          <Icon />
                        </span>
                        <span className="text-xs sm:text-sm font-medium truncate">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;