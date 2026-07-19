import { motion } from "framer-motion";
import Container from "../ui/Container";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-28 bg-slate-950">
      <Container>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-[5px] text-white">
            SKILLS
          </h2>

          <h3 className="mt-3 text-lg md:text-xl font-medium text-slate-400">
            Technical Expertise
          </h3>

          <div className="w-20 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

          <p className="mt-8 max-w-3xl mx-auto text-slate-400 text-lg leading-8">
            My technical skill set includes modern web development
            technologies, backend frameworks, databases, development tools,
            and core computer science fundamentals required for building
            scalable full-stack applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold text-white mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;