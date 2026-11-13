import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Button from "../ui/Button";
import { portfolioData } from "../../data/portfolioData";
import profile from "../../assets/images/profile.png";

const navLinks = [
  { name: "Overview", href: "#home", num: "01" },
  { name: "About", href: "#about", num: "02" },
  { name: "Skills", href: "#skills", num: "03" },
  { name: "Experience", href: "#experience", num: "04" },
  { name: "Projects", href: "#projects", num: "05" },
  { name: "Education", href: "#education", num: "06" },
  { name: "Achievements", href: "#achievements", num: "07" },
  { name: "Contact", href: "#contact", num: "08" },
];

const socialLinks = [
  { label: "GitHub", href: portfolioData.social.github, Icon: FaGithub },
  { label: "LinkedIn", href: portfolioData.social.linkedin, Icon: FaLinkedin },
  { label: "LeetCode", href: portfolioData.social.leetcode, Icon: SiLeetcode },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const updateActiveSection = () => {
      const position = window.scrollY + window.innerHeight * 0.34;
      for (const link of [...navLinks].reverse()) {
        const section = document.querySelector(link.href);
        if (section && section.offsetTop <= position) {
          setActiveSection(link.href.slice(1));
          return;
        }
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const linkClass = (href) =>
    `portfolio-nav-link ${activeSection === href.slice(1) ? "is-active" : ""}`;

  return (
    <>
      <motion.div className="portfolio-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <header className="portfolio-nav fixed inset-x-0 top-0 z-50 xl:inset-y-0 xl:right-auto xl:w-[270px]">
        <div className="portfolio-mobile-brand flex items-center justify-between px-4 py-3 xl:hidden">
          <a href="#home" className="portfolio-brand" aria-label="Shiv Jyotsana Kaushal, home">
            <span className="portfolio-brand-mark">SK</span>
            <span>Shiv Jyotsana</span>
          </a>
          <Button href={portfolioData.resume} downloadName="Shiv_Jyotsana_Kaushal_Resume.pdf" variant="primary" size="sm" className="hero-primary">
            <FaDownload className="h-3 w-3" /> Resume
          </Button>
        </div>

        <aside className="portfolio-rail hidden h-full flex-col px-6 py-8 xl:flex">
          <a href="#home" className="portfolio-brand" aria-label="Shiv Jyotsana Kaushal, home">
            <span className="portfolio-brand-mark">SK</span>
            <span>Shiv Jyotsana</span>
          </a>

          <div className="portfolio-rail-profile mt-12">
            <img src={profile} alt="Shiv Jyotsana Kaushal" className="portfolio-rail-avatar" />
            <p className="portfolio-kicker">SOFTWARE DEVELOPER</p>
            <h2 className="portfolio-name mt-3 text-sm font-bold leading-tight">Shiv Jyotsana Kaushal</h2>
            <p className="mt-2.5 text-xs leading-[1.35rem] text-slate-500">
              MCA student at SRMIST. I build full-stack products with React, Node.js, and MongoDB.
            </p>
            <span className="portfolio-location mt-5 inline-flex items-center gap-2">
              <span className="portfolio-status-dot" /> Chennai, India
            </span>
          </div>

          <nav aria-label="Portfolio navigation" className="mt-10">
            <p className="portfolio-kicker mb-3">ON THIS PAGE</p>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={linkClass(link.href)}
                    aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
                  >
                    <span className="portfolio-nav-number">{link.num}</span>
                    <span>{link.name}</span>
                    {activeSection === link.href.slice(1) && <motion.span layoutId="rail-active" className="portfolio-nav-active" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-8">
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="portfolio-social-link">
                  <Icon />
                </a>
              ))}
              <Button href={portfolioData.resume} downloadName="Shiv_Jyotsana_Kaushal_Resume.pdf" variant="primary" size="sm" className="hero-primary ml-auto">
                <FaDownload className="h-3 w-3" /> Resume
              </Button>
            </div>
            <p className="mt-5 text-[11px] text-slate-500">© {new Date().getFullYear()} Shiv Jyotsana Kaushal</p>
          </div>
        </aside>

        <nav aria-label="Portfolio navigation" className="portfolio-mobile-links flex gap-1 overflow-x-auto px-3 pb-2 xl:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={linkClass(link.href)}
              aria-current={activeSection === link.href.slice(1) ? "location" : undefined}
            >
              {link.name}
              {activeSection === link.href.slice(1) && <motion.span layoutId="mobile-nav-active" className="portfolio-mobile-active" />}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
