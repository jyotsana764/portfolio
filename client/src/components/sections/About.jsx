import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaUsers,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const bentoCards = [
  {
    icon: FaLaptopCode,
    badge: "Engineering Focus",
    title: "Full Stack Development",
    description:
      "Hands-on experience developing multi-tiered web applications using React.js, Node.js, Express.js, and MongoDB, alongside backend API development in Python and MySQL.",
  },
  {
    icon: FaGraduationCap,
    badge: "Academics",
    title: "Academic Foundation",
    description:
      "Currently pursuing Master of Computer Applications (MCA) at SRMIST, Kattankulathur (Current CGPA: 10.0 / 10). Graduated with Bachelor of Computer Applications (BCA) from The Heritage Academy (7.99 YGPA).",
  },
  {
    icon: FaUsers,
    badge: "Campus Activities",
    title: "Campus Involvement",
    description:
      "Active participant in technical student communities at SRMIST: Member — IoT Club, SRMIST; Public Relations Team — LiveWire, Directorate of IoT & Innovation.",
  },
  {
    icon: FaCode,
    badge: "Foundations",
    title: "DSA & Problem Solving",
    description:
      "Active problem solver practicing Data Structures and Algorithms on LeetCode with Java. Grounded in core Computer Science fundamentals: OOPS, DBMS, Operating Systems, and Computer Networks.",
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const cardVariant = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: i * 0.1, ease: "easeOut" },
    }),
  };

  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900">
      <Container>
        <SectionTitle
          badge="About & Campus Involvement"
          title="Background & Technical Journey"
          subtitle="Motivated MCA student with hands-on Full Stack Development experience through internships, academic coursework, and engineering projects."
        />

        {/* Narrative Biography */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            I am pursuing my Master of Computer Applications at SRM Institute of Science
            and Technology, Kattankulathur. I am passionate about building reliable,
            responsive web applications that solve real-world problems. With strong
            foundations in Java, JavaScript, the MERN stack, and relational databases, I
            continuously strive to write testable, modular, and maintainable software.
          </p>
        </div>

        {/* 4-Card Bento Summary Grid */}
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {bentoCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={cardVariant}
                className="group relative rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-slate-100 mt-2">
                    {card.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mt-2.5">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default About;