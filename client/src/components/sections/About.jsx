import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaLaptopCode,
  FaEnvelope,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import profile from "../../assets/images/profile.png";

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <Container>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-full uppercase tracking-widest text-sm">
            About Me
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-6">
            Get To Know <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
  A passionate Full Stack MERN Developer and MCA student who enjoys
  building modern web applications and continuously learning new
  technologies.
</p>
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.img
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.3 }}
              src={profile}
              alt="Shiv Jyotsana Kaushal"
              className="w-72 md:w-80 rounded-3xl border-2 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            />
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold text-white">
              Shiv Jyotsana Kaushal
            </h3>

            <h4 className="text-cyan-400 text-2xl mt-3">
  MCA Student | Aspiring Full Stack MERN Developer
</h4>

            <p className="text-slate-300 leading-8 mt-8">
              I'm currently pursuing my Master of Computer Applications (MCA)
              at SRM Institute of Science and Technology, Kattankulathur,
              Chennai.
        <br /><br />
            I enjoy developing responsive, user-friendly web applications
              using React.js, Node.js, Express.js, MongoDB, JavaScript, and
              Tailwind CSS. I'm continuously improving my problem-solving,
              Java, and Data Structures & Algorithms skills to become a
              professional software engineer.
          <br /><br />
              My goal is to contribute to impactful projects, gain industry
              experience through internships, and build scalable applications
              that solve real-world problems.
            </p>
          </motion.div>
        </div>

        {/* Information Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-20"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          {/* Education */}
          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition duration-300">

            <FaGraduationCap className="text-cyan-400 text-3xl mb-4" />

            <h4 className="text-xl font-semibold text-white">
              Education
            </h4>

            <p className="text-slate-400 mt-2">
              MCA
            </p>

            <p className="text-slate-500 text-sm">
              SRM Institute of Science and Technology
            </p>

          </div>

          {/* Location */}
          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition duration-300">

            <FaMapMarkerAlt className="text-cyan-400 text-3xl mb-4" />

            <h4 className="text-xl font-semibold text-white">
              Location
            </h4>

            <p className="text-slate-400 mt-2">
              Chennai, Tamil Nadu, India
            </p>

          </div>

          {/* Tech Stack */}
          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition duration-300">

            <FaLaptopCode className="text-cyan-400 text-3xl mb-4" />

            <h4 className="text-xl font-semibold text-white">
              Tech Stack
            </h4>

            <p className="text-slate-400 mt-2">
              React.js • Node.js • Express.js
            </p>

            <p className="text-slate-500 text-sm">
              MongoDB • Java • Tailwind CSS
            </p>

          </div>

          {/* Email */}
          <div className="bg-slate-800/60 backdrop-blur-md border border-slate-700 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition duration-300">

            <FaEnvelope className="text-cyan-400 text-3xl mb-4" />

            <h4 className="text-xl font-semibold text-white">
              Email
            </h4>

            <a
              href="mailto:sjotsana0808@gmail.com"
              className="text-slate-400 hover:text-cyan-400 break-all transition"
            >
              sjotsana0808@gmail.com
            </a>

          </div>

        </motion.div>
      </Container>
    </section>
  );
};

export default About;