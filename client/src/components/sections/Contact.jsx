import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaGraduationCap, FaLinkedin, FaGithub, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

const contactInfo = [
  {
    icon: MdEmail,
    title: "Direct Email",
    value: "sjotsana0808@gmail.com",
    link: "mailto:sjotsana0808@gmail.com",
  },
  {
    icon: MdPhone,
    title: "Phone",
    value: "+91 8100261960",
    link: "tel:+918100261960",
  },
  {
    icon: MdLocationOn,
    title: "Location",
    value: "Chennai, Tamil Nadu, India",
    link: null,
  },
  {
    icon: FaGraduationCap,
    title: "University",
    value: "SRM Institute of Science and Technology",
    link: "https://www.srmist.edu.in/",
  },
  {
    icon: FaLinkedin,
    title: "LinkedIn",
    value: "linkedin.com/in/shiv-jyotsana-kaushal",
    link: "https://www.linkedin.com/in/shiv-jyotsana-kaushal-752bb0309/",
  },
  {
    icon: FaGithub,
    title: "GitHub",
    value: "github.com/jyotsana764",
    link: "https://github.com/jyotsana764",
  },
  {
    icon: SiLeetcode,
    title: "LeetCode",
    value: "leetcode.com/u/jyotsanakasuhal_812/",
    link: "https://leetcode.com/u/jyotsanakasuhal_812/",
  },
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: null, message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: null, message: "" });

    try {
      const response = await emailjs.send(
        "service_rdayjnr",
        "template_htuzb0p",
        {
          name: formData.name,
          email: formData.email,
          title: formData.subject,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        "fkXS7W7lXXRDWn71S"
      );

      console.log("EmailJS Success:", response);
      setFeedback({
        type: "success",
        message: "Your message has been delivered! I will reply to your email shortly.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setFeedback({
        type: "error",
        message: `Failed to send message: ${
          error?.text || error?.message || "Please reach out directly via email."
        }`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-slate-950 border-t border-slate-900 relative">
      <Container>
        <SectionTitle
          badge="07 — Contact & Hiring"
          title="Get in Touch & Career Opportunities"
          subtitle="Open for Full Stack Developer, Software Engineer, and MERN Stack opportunities. Reach out via email or send a direct inquiry below."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 max-w-6xl mx-auto items-start">
          {/* Contact Details Column (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold font-heading text-slate-100 mb-6">
                Direct Channels & Profiles
              </h3>

              <div className="space-y-4">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5 p-2 rounded-xl hover:bg-slate-950/60 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          {item.title}
                        </p>
                        {item.link ? (
                          <a
                            href={item.link}
                            target={item.link.startsWith("http") ? "_blank" : undefined}
                            rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-xs sm:text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors truncate block focus-visible:outline-none focus-visible:underline"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Form Column (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl bg-slate-900/50 border border-slate-800 p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold font-heading text-slate-100 mb-1">
              Send a Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Inquiring about a full-stack role, project, or technical interview? Fill out the form below.
            </p>

            {/* Inline Feedback Banner */}
            {feedback.type && (
              <div
                role="alert"
                className={`mb-6 p-4 rounded-xl text-xs sm:text-sm flex items-start gap-3 border ${
                  feedback.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                }`}
              >
                {feedback.type === "success" ? (
                  <FaCheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <FaExclamationCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">{feedback.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Your Name <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Recruiter / Hiring Manager"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-500/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Your Email Address <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-500/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Subject <span className="text-cyan-400">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full Stack Opportunity / Technical Discussion"
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-500/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message, position details, or inquiry here..."
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-500/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={loading}
                className="w-full mt-2"
              >
                {loading ? "Sending Message..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
