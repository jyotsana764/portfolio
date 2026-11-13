import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaUsers,
  FaAward,
} from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

const bentoCards = [
  {
    icon: FaLaptopCode,
    badge: "Engineering Focus",
    title: "Full Stack MERN Architecture",
    description:
      "Specializing in multi-tiered web architectures using React.js, Node.js, Express.js, and MongoDB. Hands-on experience developing RESTful backend endpoints, custom state handling, and database schemas.",
    direction: "left",
  },
  {
    icon: FaGraduationCap,
    badge: "Academics",
    title: "Academic Background",
    description:
      "Pursuing Master of Computer Applications (MCA) at SRMIST, Kattankulathur (Current CGPA: 9.41 / 10). Graduated with Bachelor of Computer Applications (BCA) from The Heritage Academy (7.99 YGPA).",
    direction: "right",
  },
  {
    icon: FaUsers,
    badge: "Campus Leadership",
    title: "Campus & Club Involvement",
    description:
      "Active participant in collegiate technical societies at SRMIST: Member of IoT Club, SRMIST; Public Relations Team Member for LiveWire, Directorate of IoT & Innovation.",
    direction: "right",
  },
  {
    icon: FaCode,
    badge: "Foundations",
    title: "DSA & Computer Science",
    description:
      "Active problem solver practicing Data Structures and Algorithms on LeetCode using Java. Core competency in OOPS, DBMS, Operating Systems, Computer Networks, and Git workflows.",
    direction: "left",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1];

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const competencies = [
    "MERN Stack (MongoDB, Express.js, React.js, Node.js)",
    "Object-Oriented Programming in Java",
    "REST API Design, Postman Testing & Database Schemas",
    "Problem Solving in Java (Data Structures & Algorithms)",
    "SRMIST IoT Club & LiveWire Directorate Public Relations",
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900 relative">
      <Container>
        <SectionTitle
          badge="01 — Profile & Journey"
          title="Engineering Profile & Academic Background"
          subtitle="Motivated MCA student combining software engineering rigor with product-focused frontend craft and backend API architecture."
        />

        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-stretch">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="lg:col-span-7 rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                  Summary
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 leading-snug">
                Building reliable web products from interface to database.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4">
                I’m pursuing my MCA at SRM Institute of Science and Technology and build responsive full-stack applications with Java, JavaScript, MERN, and Python. I focus on clear interfaces and maintainable code.
              </p>
            </div>

            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-slate-800/80"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-20px" }}
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
              }}
            >
              {[
                { label: "MCA CGPA", value: "9.41 / 10", sub: "SRMIST (2025–2027)" },
                { label: "BCA YGPA", value: "7.99 / 10", sub: "Heritage Academy" },
                { label: "Internship", value: "Ardent Computech", sub: "Full Stack Intern" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
                  }}
                  className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 col-span-2 sm:col-span-1 first:col-span-1"
                >
                  <span className="text-xs font-mono text-slate-400 block">{stat.label}</span>
                  <span className="text-lg font-bold font-heading text-cyan-400 mt-0.5 block truncate">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-slate-500">{stat.sub}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-900/40 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Technical Core</span>
                <FaAward className="w-4 h-4 text-cyan-400" />
              </div>
              <h4 className="text-lg font-bold font-heading text-slate-100 mb-3">Key Competencies</h4>
              <motion.ul
                className="space-y-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-20px" }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
              >
                {competencies.map((item) => (
                  <motion.li
                    key={item}
                    variants={{
                      hidden: { opacity: 0, x: 14 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
                    }}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800/80">
              <span className="text-[11px] font-mono text-slate-400">Location: Chennai, Tamil Nadu, India</span>
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {bentoCards.map((card, index) => {
            const Icon = card.icon;
            const initialX = card.direction === "left" ? -36 : 36;

            return (
              <motion.div
                key={card.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: initialX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: EASE_OUT }}
                whileHover={shouldReduceMotion ? {} : { y: -3 }}
                className="group relative rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-7 hover:border-cyan-500/35 hover:bg-slate-900/80 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-100 mt-2">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mt-2.5">{card.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default About;
