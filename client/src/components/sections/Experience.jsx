import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import Container from "../ui/Container";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-28 bg-slate-900"
    >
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
            EXPERIENCE
          </h2>

          <h3 className="mt-3 text-lg md:text-xl font-medium text-slate-400">
            Professional Experience
          </h3>

          <div className="w-20 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

          <p className="mt-8 max-w-3xl mx-auto text-slate-400 text-lg leading-8">
            Gained practical industry experience through internship,
            working on real-world web applications, backend development,
            databases, and software development best practices.
          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div className="hidden md:block absolute left-7 top-0 h-full w-1 bg-cyan-500 rounded-full"></div>

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex gap-8"
          >

            {/* Timeline Icon */}

            <div className="hidden md:flex w-14 h-14 rounded-full bg-cyan-500 items-center justify-center shadow-lg z-10">
              <FaBriefcase className="text-white text-2xl" />
            </div>

            {/* Experience Card */}

            <div className="flex-1 bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-300">

              {/* Role */}

              <h3 className="text-2xl font-bold text-white">
                Full Stack Development Intern
              </h3>

              {/* Company */}

              <p className="text-cyan-400 text-lg mt-3">
                Ardent Computech Pvt. Ltd.
              </p>

              {/* Duration */}

              <div className="mt-6 flex flex-wrap gap-4">

                <span className="px-4 py-2 rounded-full bg-slate-900 text-slate-300 text-sm">
                  June 2023 – July 2023
                </span>

                <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-sm">
                  Internship
                </span>

              </div>

              {/* Project */}

              <div className="mt-8">

                <h4 className="text-xl font-semibold text-white">
                  Project
                </h4>

                <p className="text-slate-300 mt-2">
                  Hospital Management System
                </p>

              </div>

              {/* Technologies */}

              <div className="mt-8">

                <h4 className="text-xl font-semibold text-white mb-4">
                  Technologies Used
                </h4>

                <div className="flex flex-wrap gap-3">

                  {[
                    "Python",
                    "Django",
                    "MySQL",
                    "HTML",
                    "CSS",
                    "JavaScript",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

              {/* Responsibilities */}

              <div className="mt-10">

                <h4 className="text-xl font-semibold text-white mb-4">
                  Responsibilities
                </h4>

                <ul className="space-y-4 text-slate-300 leading-8 list-disc pl-5">

                  <li>
                    Developed modules for the Hospital Management System
                    using Python, Django, and MySQL.
                  </li>

                  <li>
                    Designed responsive web pages using HTML, CSS, and
                    JavaScript.
                  </li>

                  <li>
                    Worked with relational databases to store and manage
                    hospital records efficiently.
                  </li>

                  <li>
                    Collaborated with mentors and team members to
                    understand real-world software development practices.
                  </li>

                  <li>
                    Improved debugging, problem-solving, and full-stack
                    development skills through practical implementation.
                  </li>

                </ul>
                </div>
{/* Action Buttons */}

<div className="mt-10 flex flex-wrap justify-start gap-3">

  <a
  href="/Ardent_Internship_Certificate.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 text-sm font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300"
>
  View Certificate
</a>

  <a
    href="https://github.com/YOUR_USERNAME/Hospital-Management-System"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex w-fit items-center justify-center px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 text-sm font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300"
  >
     GitHub
  </a>

  <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex w-fit items-center justify-center px-4 py-2 rounded-lg border border-cyan-400 text-cyan-400 text-sm font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300"
  >
     Live Demo
  </a>

</div>

              </div>

            
            

          </motion.div>

        </div>

      </Container>
    </section>
  );
};

export default Experience;