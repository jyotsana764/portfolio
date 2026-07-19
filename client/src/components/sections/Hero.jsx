import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import profile from "../../assets/images/profile.png";
import Button from "../ui/Button";
import Container from "../ui/Container";
import TypingText from "../ui/TypingText";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center pt-24"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: [
            "radial-gradient(circle at top left, rgba(34,211,238,0.18), transparent 45%)",
            "radial-gradient(circle at top right, rgba(34,211,238,0.18), transparent 45%)",
            "radial-gradient(circle at bottom left, rgba(34,211,238,0.18), transparent 45%)",
            "radial-gradient(circle at top left, rgba(34,211,238,0.18), transparent 45%)",
          ],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Scroll Down */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-cyan-400"
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span className="text-sm tracking-[4px] uppercase">
          Scroll Down
        </span>

        <span className="text-3xl mt-2">↓</span>
      </motion.div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Greeting */}
            <p className="text-cyan-400 text-xl font-medium tracking-wide mb-4">
              Hello, I'm
            </p>

            {/* Name */}
              <h1 className="text-4xl md:text-5xl lg:text-[3rem] font-extrabold tracking-tight text-white leading-none whitespace-nowrap">
  {portfolioData.personal.name}
</h1>

            {/* Typing Animation */}
            <div className="mt-3">
              <TypingText />
            </div>

            {/* Description */}
            <p className="text-slate-300 text-lg leading-9 mt-8 max-w-xl">
              {portfolioData.personal.subtitle}
            </p>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-5 mt-10"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.6,
                duration: 0.8,
              }}
            >
              <Button
                href={portfolioData.resume}
                downloadName="Shiv_Jyotsana_Kaushal.pdf"
                className="gap-2"
              >
                <FaDownload />
                Download Resume
              </Button>

              <Button href="#contact">
                Contact Me
              </Button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              className="flex items-center gap-6 mt-8 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.9,
                duration: 0.8,
              }}
            >
              {/* GitHub */}
              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900 border border-cyan-400/20 text-cyan-400 text-2xl hover:bg-cyan-400 hover:text-slate-900 hover:scale-110 transition-all duration-300"
              >
                <FaGithub />
              </a>

              {/* LinkedIn */}
              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900 border border-cyan-400/20 text-cyan-400 text-2xl hover:bg-cyan-400 hover:text-slate-900 hover:scale-110 transition-all duration-300"
              >
                <FaLinkedin />
              </a>
              <a
  href={portfolioData.social.leetcode}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="LeetCode"
  className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900 border border-cyan-400/20 text-cyan-400 text-2xl hover:bg-cyan-400 hover:text-slate-900 hover:scale-110 transition-all duration-300"
>
  <SiLeetcode />
</a>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -15, 0],
            }}
            transition={{
              opacity: { duration: 1 },
              x: { duration: 1 },
              y: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <div className="relative">

              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-20"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.35, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Profile Image */}
              <motion.img
                src={profile}
                alt="Shiv Jyotsana Kaushal"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 w-96 h-96 object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.4)]"
              />

            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;