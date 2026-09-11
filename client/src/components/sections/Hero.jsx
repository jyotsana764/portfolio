import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import profile from "../../assets/images/profile.png";
import Button from "../ui/Button";
import Container from "../ui/Container";
import TypingText from "../ui/TypingText";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeIn = {
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut" },
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-slate-950"
    >
      {/* Subtle Static Architectural Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% -10%, rgba(6, 182, 212, 0.12), transparent 70%)",
        }}
      />

      <Container>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (Content) */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left"
            initial={fadeIn.initial}
            animate={fadeIn.animate}
            transition={fadeIn.transition}
          >
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for SDE / Full Stack Roles (MCA 2027)</span>
            </div>

            {/* Greeting & Name */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-slate-50 tracking-tight mt-5 leading-tight">
              Shiv Jyotsana Kaushal
            </h1>

            {/* Typing Role Cycler */}
            <div className="mt-2 w-full">
              <TypingText />
            </div>

            {/* Subtitle / Pitch */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mt-4">
              {portfolioData.personal.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mt-8">
              <Button
                href={portfolioData.resume}
                downloadName="Shiv_Jyotsana_Kaushal_Resume.pdf"
                variant="primary"
                size="md"
              >
                <FaDownload className="w-3.5 h-3.5" />
                Download Resume
              </Button>

              <Button href="#projects" variant="secondary" size="md">
                View Projects
                <FaArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Social Links & Coding Handles */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-800/80 w-full max-w-md">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider mr-2">
                Connect:
              </span>

              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaGithub className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>

              <a
                href={portfolioData.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 flex items-center justify-center text-slate-300 hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <SiLeetcode className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column (Visual / Technical Showcase Card) */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="w-full max-w-sm sm:max-w-md bg-slate-900/60 rounded-2xl border border-slate-800 p-5 shadow-xl shadow-black/30">
              {/* Profile Image Frame */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                <img
                  src={profile}
                  alt="Shiv Jyotsana Kaushal"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* Verified Metrics Strip */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-xs font-mono text-slate-400">Current CGPA</p>
                  <p className="text-xl font-bold font-heading text-cyan-400 mt-0.5">
                    9.41 <span className="text-xs text-slate-500 font-normal">/ 10</span>
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">MCA @ SRMIST</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <p className="text-xs font-mono text-slate-400">Full Stack Intern</p>
                  <p className="text-base font-bold font-heading text-slate-200 mt-0.5 truncate">
                    Ardent Computech
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">June – July 2023</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;