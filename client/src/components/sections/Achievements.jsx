import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaBriefcase,
  FaCode,
} from "react-icons/fa";
import Container from "../ui/Container";

const achievements = [
  {
    icon: <FaLaptopCode />,
    title: "International Level Hackathon 360° – 3.0",
    description:
      "Participated in the International Level Hackathon 360° – 3.0, showcasing teamwork, innovation, and problem-solving skills.",
    certificate: "/Hackathon_Certificate.pdf",
  },
  {
    icon: <FaCode />,
    title: "International Research & Innovation Summit",
    description:
      "Participated in the International Research and Innovation Summit organized by SRM Institute of Science and Technology in collaboration with IEEE.",
    certificate: "/Research_Summit_Certificate.pdf",
  },
  {
    icon: <FaBriefcase />,
    title: "Flipkart SCOA Data Entry Operator Training",
    description:
      "Successfully completed the Flipkart SCOA Data Entry Operator Training Program.",
    certificate: "/Flipkart_SCOA_Certificate.pdf",
  },
  {
  icon: <FaGraduationCap />,
  title: "AWS Academy Cloud Virtual Internship",
  description:
    "Successfully completed the 10-week AWS Academy Cloud Virtual Internship conducted by EduSkills in collaboration with AWS Academy at SRM Institute of Science and Technology, gaining practical knowledge of cloud computing fundamentals and AWS services.",
  certificate: "/AWS_Cloud_Virtual_Internship_Certificate.pdf",
},
  {
    icon: <FaLaptopCode />,
    title: "AWS Academy Graduate",
    description:
      "Successfully completed AWS Academy Cloud Foundations and AWS Academy Cloud Architecting programs.",
    certificate: "/AWS_Graduate_Certificate.pdf",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-28 bg-slate-900">
      <Container>
        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-[5px] text-white">
            ACHIEVEMENTS
          </h2>

          <h3 className="mt-3 text-lg md:text-xl text-slate-400">
            Achievements & Recognition
          </h3>

          <div className="w-20 h-1 bg-cyan-400 rounded-full mx-auto mt-5"></div>

          <p className="mt-8 max-w-3xl mx-auto text-slate-400 text-lg leading-8">
            Academic achievements, certifications, internships, and industry
            recognition that reflect my continuous learning and professional
            growth in software development.
          </p>
        </motion.div>

        {/* Achievement Cards */}

        <div className="grid md:grid-cols-2 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800/70 backdrop-blur-md border border-slate-700 rounded-3xl p-8 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white text-2xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-5 text-slate-300 leading-8">
                {item.description}
              </p>
              <div className="mt-8">
  <a
    href={item.certificate}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center px-5 py-2 rounded-lg border border-cyan-400 text-cyan-400 font-medium hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300"
  >
     View Certificate
  </a>
</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Achievements;