import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "../../data/portfolioData";
import profile from "../../assets/images/profile.png";
import Button from "../ui/Button";
import Container from "../ui/Container";
import TypingText from "../ui/TypingText";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const enter = (delay = 0) => ({
    initial: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section
      id="home"
      className="hero-stage relative isolate flex min-h-[92svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      <div className="hero-motion-bg" aria-hidden="true">
        <span className="hero-motion-orb hero-motion-orb-one" />
        <span className="hero-motion-orb hero-motion-orb-two" />
        <span className="hero-motion-grid" />
      </div>

      <Container>
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <div className="max-w-2xl">
            <motion.p {...enter(0.05)} className="font-mono text-sm text-[#697681]">
              <span className="text-[#3b5bdb]">~/portfolio $</span> whoami
            </motion.p>

            <motion.p
              {...enter(0.12)}
              className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#3b5bdb] sm:text-sm"
            >
              Software developer
            </motion.p>

            <motion.h1
              {...enter(0.18)}
              className="portfolio-name mt-3 max-w-2xl text-4xl font-bold leading-[1.06] tracking-[-0.04em] sm:text-[2.8rem] md:text-[3.2rem] xl:text-[3.5rem]"
            >
              Shiv Jyotsana Kaushal
            </motion.h1>

            <motion.div {...enter(0.25)} className="hero-typing mt-5 min-h-10">
              <TypingText />
            </motion.div>

            <motion.p
              {...enter(0.32)}
              className="mt-5 max-w-xl text-base leading-7 text-[#59635e] sm:text-lg sm:leading-8"
            >
              I’m pursuing an MCA at SRM Institute of Science and Technology. I build full-stack
              web applications and enjoy working through the details, from a clear interface to
              the API and data behind it.
            </motion.p>

            <motion.div {...enter(0.4)} className="mt-8 flex flex-wrap gap-3">
              <Button
                href={portfolioData.resume}
                downloadName="Shiv_Jyotsana_Kaushal_Resume.pdf"
                variant="primary"
                size="md"
                className="hero-primary"
              >
                <FaDownload className="h-3.5 w-3.5" />
                Download Resume
              </Button>
              <Button href="#projects" variant="secondary" size="md" className="hero-secondary">
                Explore Projects <FaArrowRight className="h-3.5 w-3.5" />
              </Button>
            </motion.div>

            <motion.div
              {...enter(0.48)}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#59635e]"
            >
              <span className="font-medium text-[#26352e]">Find me</span>
              <a className="hero-social-link" href={portfolioData.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub /> <span>GitHub</span>
              </a>
              <a className="hero-social-link" href={portfolioData.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin /> <span>LinkedIn</span>
              </a>
              <a className="hero-social-link" href={portfolioData.social.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
                <SiLeetcode /> <span>LeetCode</span>
              </a>
            </motion.div>

            <motion.div
              {...enter(0.55)}
              className="mt-9 grid max-w-xl grid-cols-3 border-t border-[#26352e]/15 pt-5"
            >
              <div className="pr-3">
                <p className="font-heading text-2xl font-bold text-[#17202b]">9.41<span className="text-[#3b5bdb]">/10</span></p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#77817b] sm:text-xs">Current CGPA</p>
              </div>
              <div className="border-l border-[#26352e]/15 px-4">
                <p className="font-heading text-2xl font-bold text-[#17202b]">MERN</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#77817b] sm:text-xs">Full stack</p>
              </div>
              <div className="border-l border-[#26352e]/15 pl-4">
                <p className="font-heading text-2xl font-bold text-[#17202b]">2027</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#77817b] sm:text-xs">MCA expected</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            {...enter(0.22)}
            className="relative mx-auto w-full max-w-[23rem] lg:mr-0"
          >
            <div className="hero-portrait-halo" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-[#17202b]/10 bg-white p-2.5 shadow-[0_24px_70px_rgba(23,32,43,0.12)] sm:p-3">
              <img
                src={profile}
                alt="Portrait of Shiv Jyotsana Kaushal"
                fetchPriority="high"
                className="hero-portrait block h-auto w-full rounded-[1.45rem] object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs font-medium tracking-wide text-[#697681]">
              <span className="portfolio-name">Shiv Jyotsana Kaushal</span><span className="px-1.5 text-[#3b5bdb]">/</span> Full Stack Developer
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
