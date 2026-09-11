import { motion, useReducedMotion } from "framer-motion";
import {
  FaTrophy,
  FaAward,
  FaExternalLinkAlt,
  FaMedal,
  FaCode,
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
    certificate: "/certificates/Logitech_Hackathon_Certificate.pdf",
  },

  {
    icon: FaMedal,
    title: "Adobe University Hackathon",
    organizer: "Adobe & Unstop",
    date: "August 2026",
    badge: "Hackathon",
    description:
      "Participated in the Adobe University Hackathon conducted in collaboration with Unstop, solving competitive software engineering and digital interface challenges.",
    certificate: "/certificates/Adobe_Hackathon_Certificate.pdf",
  },

  {
    icon: FaAward,
    title: "International Level Hackathon 360° – 3.0",
    organizer: "Hackathon 360",
    date: "January 2026",
    badge: "Verified Certificate",
    description:
      "Demonstrated problem-solving, collaborative teamwork, and full-stack software development under time-constrained hackathon sprint conditions.",
    certificate: "/certificates/International_Hackathon_Certificate.pdf",
  },

  {
    icon: FaCode,
    title: "MERN Full Stack Development With Project Virtual Internship",
    organizer: "EduSkills Academy",
    date: "June – August 2026",
    badge: "Verified Certificate",
    description:
      "Successfully completed an 8-week virtual internship focused on MERN Full Stack Development with project-based learning.",
    certificate: "/certificates/MERN_Internship_Certificate.pdf",
  },
];

const Achievements = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900"
    >
      <Container>
        <SectionTitle
          badge="Honors & Recognition"
          title="Achievements & Certifications"
          subtitle="Hackathons, technical competitions, and verified development programs."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[11px] font-mono text-cyan-400 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-slate-100">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mt-1">
                    <span>{item.organizer}</span>
                    <span>•</span>
                    <span className="text-slate-500">{item.date}</span>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mt-3.5">
                    {item.description}
                  </p>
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