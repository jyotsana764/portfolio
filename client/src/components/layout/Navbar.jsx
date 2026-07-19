import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import Button from "../ui/Button";
import { portfolioData } from "../../data/portfolioData";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-cyan-400 cursor-pointer">
            Shiv Jyotsana Kaushal
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-slate-300 font-medium">
            <li>
              <a href="#home" className="hover:text-cyan-400 duration-300">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-cyan-400 duration-300">
                About
              </a>
            </li>

            <li>
              <a href="#skills" className="hover:text-cyan-400 duration-300">
                Skills
              </a>
            </li>

            <li>
              <a href="#projects" className="hover:text-cyan-400 duration-300">
                Projects
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-cyan-400 duration-300">
                Contact
              </a>
            </li>
          </ul>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-5">

            <a
              href={portfolioData.social.github}
              target="_blank"
              rel="noreferrer"
              className="text-xl text-slate-300 hover:text-cyan-400 duration-300"
            >
              <FaGithub />
            </a>

            <a
              href={portfolioData.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-xl text-slate-300 hover:text-cyan-400 duration-300"
            >
              <FaLinkedin />
            </a>

            <Button
              href={portfolioData.resume}
              downloadName="Shiv_Jyotsana_Kaushal.pdf"
            >
              Resume
            </Button>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-white"
          >
            {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800">

            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-slate-300 hover:text-cyan-400"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-slate-300 hover:text-cyan-400"
            >
              About
            </a>

            <a
              href="#skills"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-slate-300 hover:text-cyan-400"
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-slate-300 hover:text-cyan-400"
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-slate-300 hover:text-cyan-400"
            >
              Contact
            </a>

          </div>
        )}

      </nav>
    </>
  );
};

export default Navbar;