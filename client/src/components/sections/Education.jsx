import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import Container from "../ui/Container";

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "SRM Institute of Science and Technology",
    location: "Kattankulathur, Chennai, Tamil Nadu",
    duration: "2025 – 2027 (Expected)",
    score: "Current CGPA : 10.0 / 10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "The Heritage Academy",
    location: "Kolkata, West Bengal",
    duration: "2021 – 2024",
    score: "YGPA : 7.99 / 10",
  },
  {
    degree: "Higher Secondary (Class XII)",
    institute: "Sri Chaitanya Techno School",
    location: "Visakhapatnam, Andhra Pradesh",
    duration: "2020",
    score: "Percentage : 63.12%",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-28 bg-slate-950"
    >
      <Container>

        {/* Section Heading */}

<motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="text-center mb-24"
>

  {/* Main Heading */}

  <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-[5px] text-white">
  EDUCATION
</h2>

  {/* Subtitle */}

  <h3 className="mt-4 text-xl md:text-2xl font-medium text-slate-400">
    Academic Journey
  </h3>

  {/* Divider */}

  <div className="w-20 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

  {/* Description */}

  <p className="mt-8 max-w-3xl mx-auto text-slate-400 text-lg leading-8">
    Building a strong academic foundation in Computer Science,
    Software Development, and modern technologies while
    continuously enhancing technical knowledge and
    problem-solving skills.
  </p>

</motion.div>



        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div className="hidden md:block absolute left-7 top-0 h-full w-1 bg-cyan-500 rounded-full"></div>

          <div className="space-y-12">

            {educationData.map((item, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className="relative flex gap-8"
              >

                {/* Timeline Icon */}

                <div className="hidden md:flex w-14 h-14 rounded-full bg-cyan-500 items-center justify-center shadow-lg z-10">
                  <FaGraduationCap className="text-white text-2xl" />
                </div>

                {/* Card */}

                <div className="flex-1 bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-300">

                  <h3 className="text-2xl font-bold text-white">
                    {item.degree}
                  </h3>

                  <p className="text-cyan-400 text-lg mt-3">
                    {item.institute}
                  </p>

                  <p className="text-slate-400 mt-2">
                    {item.location}
                  </p>

                  <div className="flex flex-wrap gap-6 mt-6">

                    <span className="px-4 py-2 rounded-full bg-slate-900 text-slate-300 text-sm">
                      {item.duration}
                    </span>

                    <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-sm font-semibold">
                      {item.score}
                    </span>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </Container>
    </section>
  );
};

export default Education;