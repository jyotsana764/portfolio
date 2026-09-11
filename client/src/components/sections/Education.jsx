import { motion, useReducedMotion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "SRM Institute of Science and Technology",
    location: "Kattankulathur, Chennai, Tamil Nadu",
    duration: "Expected 2027 (2025 – 2027)",
    score: "Current CGPA: 9.41 / 10",
    highlight: true,
    description:
      "Advanced coursework in Full Stack Development, Object-Oriented Software Engineering, Database Systems, and Cloud Computing while actively participating in collegiate hackathons.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "The Heritage Academy",
    location: "Kolkata, West Bengal",
    duration: "2021 – 2024",
    score: "YGPA: 7.99 / 10",
    highlight: false,
    description:
      "Built foundational knowledge in Computer Science, Data Structures & Algorithms, Database Management, and Object-Oriented Programming with practical software projects.",
  },
  {
    degree: "Higher Secondary(Class  XII)",
    institute: "Sri Chaitanya Techno School",
    location: "Visakhapatnam, Andhra Pradesh",
    duration: "2018 – 2020",
    score: "YGPA: 63.2%",
    highlight: false,
   
  },
];

const Education = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900">
      <Container>
        <SectionTitle
          badge="Academic Background"
          title="Education & Qualifications"
          subtitle="Strong academic foundation in Computer Science and Software Development with verified institutional distinctions."
        />

        <div className="max-w-3xl mx-auto space-y-6">
          {educationData.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className={`rounded-2xl bg-slate-900/50 border p-6 sm:p-8 transition-all duration-200 ${
                item.highlight
                  ? "border-cyan-500/30 bg-gradient-to-b from-slate-900/80 to-slate-900/40"
                  : "border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <FaGraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">
                      {item.degree}
                    </h3>
                    <p className="text-cyan-400 font-medium text-sm sm:text-base mt-0.5">
                      {item.institute}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <FaMapMarkerAlt className="w-3 h-3 text-slate-500" />
                      {item.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
                  <span className="text-xs font-mono px-3 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                    {item.duration}
                  </span>
                  <span
                    className={`text-xs font-mono font-semibold px-3 py-1 rounded-md ${
                      item.highlight
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
                    }`}
                  >
                    {item.score}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mt-4">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Education;