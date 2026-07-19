import { motion } from "framer-motion";
import Container from "../ui/Container";

const projects = [
  {
    title: "SafeHer - AI Powered Women Safety Platform",
    status: "Ongoing",
    description:
      "An AI-powered women safety platform designed to enhance safety during events through emergency SOS alerts, live location sharing, secure authentication, and real-time communication.",
    tech: [
  "React.js",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB Atlas",
  "Mongoose",
  "JWT Authentication",
  "bcrypt.js",
  "REST API",
  
],
    github: "#",
    demo: "#",
    ongoing: true,
  },
  {
    title: "E-Commerce Website",
    status: "Completed",
    description:
      "A full-stack e-commerce platform featuring secure authentication, product browsing, shopping cart, order management, and a responsive user interface for seamless online shopping.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    github: "#",
    demo: "#",
    ongoing: true,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-28 bg-slate-900">
      <Container>
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-[5px] text-white">
            PROJECTS
          </h2>

          <h3 className="mt-3 text-lg md:text-xl text-slate-400">
            Featured Projects
          </h3>

          <div className="w-20 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

          <p className="mt-8 max-w-3xl mx-auto text-slate-400 text-lg leading-8">
            A collection of projects showcasing my expertise in full-stack web
            development, modern technologies, and problem-solving skills.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-300"
            >
              {/* Status */}

              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                  project.ongoing
                    ? "bg-yellow-500/10 border border-yellow-400/30 text-yellow-400"
                    : "bg-green-500/10 border border-green-400/30 text-green-400"
                }`}
              >
                {project.status}
              </span>

              {/* Title */}

              <h3 className="mt-6 text-2xl font-bold text-white">
                {project.title}
              </h3>

              {/* Description */}

              <p className="mt-5 text-slate-300 leading-8">
                {project.description}
              </p>

              {/* Tech Stack */}

              <div className="mt-8 flex flex-wrap gap-3">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2 rounded-lg border border-cyan-400 text-cyan-400 font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2 rounded-lg border border-cyan-400 text-cyan-400 font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300"
                >
                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;