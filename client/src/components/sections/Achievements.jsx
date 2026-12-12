import { motion, useReducedMotion } from "framer-motion";
import {
  FaTrophy,
  FaAward,
  FaExternalLinkAlt,
  FaMedal,
  FaCode,
  FaBriefcase,
} from "react-icons/fa";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

const achievements = [
  {
    icon: FaTrophy,
    title: "Women Who Master Hackathon",
    organizer: "Logitech",
    date: "July 2026",
    badge: "Hackathon",
    description:
      "Participated in the Women Who Master Hackathon organized by Logitech, focusing on impactful technology solutions, team collaboration, and rapid software prototyping.",
    certificate: "/certificates/Logitech_Women_Who_Master_Certificate.png",
  },
  {
    icon: FaMedal,
    title: "Adobe University Hackathon",
    organizer: "Adobe & Unstop",
    date: "August 2026",
    badge: "Hackathon",
    description:
      "Participated in the Adobe University Hackathon conducted in collaboration with Unstop, solving competitive software engineering and digital interface challenges.",
    certificate: "/certificates/Adobe_University_Hackathon_Certificate.png",
  },
  {
    icon: FaAward,
    title: "International Level Hackathon 360° – 3.0",
    organizer: "Hackathon 360",
    date: "February 2026",
    badge: "Verified Certificate",
    description:
      "Demonstrated problem-solving, collaborative teamwork, and full-stack software development under time-constrained hackathon sprint conditions.",
    certificate: "/Hackathon_Certificate.pdf",
  },
  {
    icon: FaCode,
    title: "MERN Full Stack Development Virtual Internship",
    organizer: "AICTE & EduSkills Academy",
    date: "June – August 2026",
    badge: "Verified Certificate",
    description:
      "Successfully completed an 8-week virtual internship program focused on MERN Full Stack Development with project-based deliverables.",
    certificate: "/certificates/MERN_Virtual_Internship_Certificate.png",
  },
  {
    icon: FaCode,
    title: "AlgoVerse: The DSA Challenge",
    organizer: "TechVerse Solutions",
    date: "2026",
    badge: "Coding Challenge",
    description:
      "Participated in the AlgoVerse DSA Challenge organized by TechVerse Solutions.",
    certificate: "/certificates/AlgoVerse_DSA_Challenge_Certificate.png",
  },
  {
    icon: FaBriefcase,
    title: "Flipkart SCOA Data Entry Operator Training",
    organizer: "Flipkart",
    date: "September 2025",
    badge: "Training Program",
    description:
      "Successfully completed the Flipkart SCOA Data Entry Operator Training Program.",
    certificate: "/Flipkart_SCOA_Certificate.pdf",
    accent: "violet",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1];

const Achievements = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900 relative"
    >
      <Container>
        <SectionTitle
          badge="06 — Honors & Certifications"
          title="Hackathons & Verified Certifications"
          subtitle="Competitive coding hackathons, engineering challenges, and verified technical development programs."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            const isViolet = item.accent === "violet";
            const initialX = index % 2 === 0 ? -36 : 36;

            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: initialX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.07, ease: EASE_OUT }}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                className={`rounded-2xl bg-slate-900/50 border p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between group ${
                  isViolet
                    ? "border-violet-500/20 hover:border-violet-500/40 hover:bg-slate-900/80"
                    : "border-slate-800 hover:border-cyan-500/35 hover:bg-slate-900/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <motion.div
                      whileHover={shouldReduceMotion ? {} : { scale: 1.1, rotate: -4 }}
                      transition={{ duration: 0.2 }}
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        isViolet
                          ? "bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:bg-violet-500 group-hover:text-slate-950"
                          : "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <span
                      className={`text-[11px] font-mono px-2.5 py-1 rounded-md border ${
                        isViolet
                          ? "text-violet-400 bg-violet-500/10 border-violet-500/20"
                          : "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-slate-100">{item.title}</h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mt-1">
                    <span>{item.organizer}</span>
                    <span aria-hidden="true">•</span>
                    <span className="text-slate-500">{item.date}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mt-3.5">{item.description}</p>
                </div>

                {item.certificate && (
                  <div className="mt-6 pt-5 border-t border-slate-800/80">
                    <Button
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                    >
                      <FaExternalLinkAlt className="w-3 h-3" />
                      View Certificate
                    </Button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Achievements;

