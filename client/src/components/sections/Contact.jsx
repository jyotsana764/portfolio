import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaGraduationCap, FaLinkedin, FaGithub } from "react-icons/fa";

const contactInfo = [
  {
    icon: <MdEmail size={24} />,
    title: "Email",
    value: "sjotsana0808@gmail.com",
    link: "mailto:sjotsana0808@gmail.com",
  },
  {
    icon: <MdPhone size={24} />,
    title: "Phone",
    value: "+91 8100261960",
    link: "tel:+918100261960",
  },
  {
    icon: <MdLocationOn size={24} />,
    title: "Location",
    value: "Chennai, Tamil Nadu, India",
  },
  {
    icon: <FaGraduationCap size={22} />,
    title: "College",
    value: "SRM Institute of Science and Technology",
    link: "https://www.srmist.edu.in/",
  },
  {
    icon: <FaLinkedin size={22} />,
    title: "LinkedIn",
    value: "linkedin.com/in/shiv-jyotsana-kaushal-752bb0309",
    link: "https://www.linkedin.com/in/shiv-jyotsana-kaushal-752bb0309/",
  },
  {
    icon: <FaGithub size={22} />,
    title: "GitHub",
    value: "github.com/jyotsana764",
    link: "https://github.com/jyotsana764",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    const response = await emailjs.send(
      "service_8b2rkd2",
      "template_e9g8827",
      {
        name: formData.name,
        email: formData.email,
        title: formData.subject,
        message: formData.message,
        time: new Date().toLocaleString(),
      },
      "YSDV3Gf4bUN91PXoB"
    );

    console.log("EmailJS Success:", response);

    alert("✅ Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    console.error("EmailJS Error:", error);

    alert(
      `❌ Failed to send message.

Status: ${error?.status || "Unknown"}

Message: ${error?.text || error?.message || "Unknown Error"}`
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <section id="contact" className="py-24 px-6 bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-full uppercase tracking-widest text-sm">
            Contact
          </span>

          <h2 className="text-5xl font-bold mt-6">
            Let's <span className="text-cyan-400">Connect</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            I'm always open to discussing internships, full-stack development,
            collaborations, and exciting opportunities. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-semibold mb-8 text-cyan-400">
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300">
                    {item.icon}
                  </div>

                  <div>
                    <h4 className="font-semibold">{item.title}</h4>

                    {item.link ? (
                      <a
                        href={item.link}
                        target={
                          item.link.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-cyan-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-slate-400">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 space-y-5"
          >
            <h3 className="text-2xl font-semibold text-cyan-400">
              Send a Message
            </h3>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-400"
            />

            <textarea
              rows={6}
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-cyan-400 resize-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 text-slate-900 font-semibold py-3 rounded-lg transition duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}