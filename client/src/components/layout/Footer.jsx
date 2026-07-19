import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Left */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-cyan-400">
              Shiv Jyotsana Kaushal
            </h2>

            <p className="text-slate-400 mt-2">
              Full Stack Developer | MCA Student
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">

            <a
              href="https://github.com/jyotsana764"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-cyan-400 hover:text-slate-900 transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/shiv-jyotsana-kaushal-752bb0309/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-cyan-400 hover:text-slate-900 transition duration-300"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="mailto:sjotsana0808@gmail.com"
              className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-cyan-400 hover:text-slate-900 transition duration-300"
            >
              <MdEmail size={24} />
            </a>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-slate-500 text-center md:text-left">
            © {year} Shiv Jyotsana Kaushal. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
          >
            <FaArrowUp />
            Back to Top
          </a>

        </div>

      </div>
    </footer>
  );
}