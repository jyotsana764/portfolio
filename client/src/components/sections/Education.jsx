import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  FaGraduationCap,
  FaUniversity,
  FaSchool,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Container from "../ui/Container";

/* ─── Education Data ─────────────────────────────────────────────────────── */
const educationData = [
  {
    num: "01",
    shortLabel: "MCA",
    fullDegree: "Master of Computer Applications (MCA)",
    institute: "SRM Institute of Science and Technology",
    location: "Chennai, Tamil Nadu",
    duration: "2025 – 2027",
    status: "Current",
    metricValue: "9.41",
    metricSuffix: "/ 10",
    metricLabel: "OVERALL CGPA",
    description:
      "Advanced postgraduate program covering Full Stack Development, Cloud Architectures, Object-Oriented Software Engineering, Advanced Database Systems, and competitive hackathon engineering.",
    accent: "cyan",
    Icon: FaGraduationCap,
  },
  {
    num: "02",
    shortLabel: "BCA",
    fullDegree: "Bachelor of Computer Applications (BCA)",
    institute: "The Heritage Academy",
    location: "Kolkata, West Bengal",
    duration: "2021 – 2024",
    status: null,
    metricValue: "7.99",
    metricSuffix: "/ 10",
    metricLabel: "YGPA",
    description:
      "Undergraduate computer application degree building core foundations in Data Structures & Algorithms, Object-Oriented Programming, Database Management, and Web Technologies.",
    accent: "violet",
    Icon: FaUniversity,
  },
  {
    num: "03",
    shortLabel: "CLASS XII",
    fullDegree: "Higher Secondary Education (Class XII)",
    institute: "Sri Chaitanya Techno School",
    location: "Visakhapatnam, Andhra Pradesh",
    duration: "2020",
    status: null,
    metricValue: "63.12",
    metricSuffix: "%",
    metricLabel: "CLASS XII PERCENTAGE",
    description:
      "Completed higher secondary education with a focus on Mathematics, Physics, and Computer Science, building the analytical foundation for a career in software engineering.",
    accent: "amber",
    Icon: FaSchool,
  },
];

/* Warm, high-contrast accents tuned for the light education cards. */
const TOKENS = Object.fromEntries(["cyan", "violet", "amber"].map((name) => [name, {
  rail: "#3b5bdb",
  nodeBg: "#edf1ff",
  nodeBorder: "rgba(59,91,219,0.28)",
  nodeColor: "#2f46b6",
  nodeGlow: "rgba(59,91,219,0.08)",
  chipBg: "#edf1ff",
  chipBorder: "rgba(59,91,219,0.2)",
  chipText: "#2f46b6",
  metricColor: "#2f46b6",
  cardBorder: "rgba(23,32,43,0.12)",
  cardBorderHover: "rgba(59,91,219,0.38)",
  accentLine: "rgba(59,91,219,0.24)",
  instColor: "#344353",
  topBar: "linear-gradient(to right, rgba(59,91,219,0.58), rgba(59,91,219,0.18), transparent)",
}]));

/* ─── Single Education Entry ─────────────────────────────────────────────── */
const EducationEntry = ({ item, index, isLast, shouldReduceMotion }) => {
  const t = TOKENS[item.accent];
  const Icon = item.Icon;

  return (
    <div className="relative flex items-start">
      {/* ── Node + vertical connector ── */}
      <div className="flex flex-col items-center shrink-0 mr-5 sm:mr-7">
        {/* Icon node */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.4, delay: index * 0.1, ease: [0.34, 1.4, 0.64, 1] }}
          className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: t.nodeBg,
            border: `1.5px solid ${t.nodeBorder}`,
            color: t.nodeColor,
            boxShadow: `0 0 0 5px ${t.nodeGlow}`,
          }}
          aria-hidden="true"
        >
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.div>

        {/* Vertical connector line */}
        {!isLast && (
          <div
            className="w-px mt-2 flex-1 min-h-12"
            style={{
              background: `linear-gradient(to bottom, ${t.rail}55, ${t.rail}11, transparent)`,
            }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* ── Content card ── */}
      <motion.article
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.08, ease: [0.22, 1, 0.36, 1] }}
        whileHover={
          shouldReduceMotion
            ? {}
            : { y: -3, transition: { duration: 0.18, ease: "easeOut" } }
        }
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = t.cardBorderHover;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = t.cardBorder;
        }}
        className="flex-1 mb-10 sm:mb-12 rounded-2xl cursor-default"
        style={{
          background: "#e4e9ed",
          border: `1px solid ${t.cardBorder}`,
        }}
        aria-label={`${item.fullDegree} — ${item.institute}`}
      >
        {/* Accent top stripe */}
        <div
          className="h-[2px] w-full rounded-t-2xl"
          style={{ background: t.topBar }}
          aria-hidden="true"
        />

        <div className="p-5 sm:p-6 lg:p-7">
          {/* Row: info + metric */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">

            {/* Left column */}
            <div className="flex-1 min-w-0">
              {/* Numbered chip */}
              <span
                className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.14em] px-2.5 py-[3px] rounded mb-3 select-none"
                style={{
                  color: t.chipText,
                  background: t.chipBg,
                  border: `1px solid ${t.chipBorder}`,
                }}
              >
                {item.num}
                <span className="opacity-30 mx-0.5">/</span>
                {item.shortLabel}
                {item.status && (
                  <>
                    <span className="mx-1 opacity-30" aria-hidden="true">·</span>
                    {item.status}
                  </>
                )}
              </span>

              {/* Degree title */}
              <h3 className="text-base sm:text-lg lg:text-xl font-bold font-heading text-slate-100 leading-snug">
                {item.fullDegree}
              </h3>

              {/* Institute */}
              <p
                className="text-sm font-semibold mt-1.5 leading-snug"
                style={{ color: t.instColor }}
              >
                {item.institute}
              </p>

              {/* Location */}
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 mt-1.5 font-mono">
                <FaMapMarkerAlt className="w-3 h-3 shrink-0 opacity-60" aria-hidden="true" />
                {item.location}
              </p>

              {/* Duration */}
              <div className="mt-3">
                <span
                  className="inline-block text-[10px] font-mono tracking-wider px-2.5 py-0.5 rounded"
                  style={{
                    color: "#465563",
                    background: "#d8e0e5",
                    border: "1px solid rgba(23,32,43,0.12)",
                  }}
                >
                  {item.duration}
                </span>
              </div>
            </div>

            {/* Right column: metric */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.1 + 0.22, ease: "easeOut" }}
              className="shrink-0 flex flex-col items-start sm:items-end"
            >
              <div className="flex items-baseline gap-1 leading-none">
                <span
                  className="text-3xl sm:text-4xl font-bold font-mono tracking-tight leading-none"
                  style={{ color: t.metricColor }}
                >
                  {item.metricValue}
                </span>
                {item.metricSuffix === "%" ? (
                  <span
                    className="text-xl font-mono"
                    style={{ color: t.metricColor, opacity: 0.80 }}
                  >
                    %
                  </span>
                ) : (
                  <span
                    className="text-sm font-mono"
                    style={{ color: t.nodeColor, opacity: 0.70 }}
                  >
                    {item.metricSuffix}
                  </span>
                )}
              </div>
              <span
                className="text-[10px] font-mono uppercase tracking-[0.12em] mt-1.5"
                style={{ color: "#465563" }}
              >
                {item.metricLabel}
              </span>
            </motion.div>
          </div>

          {/* Divider */}
          <div
            className="w-full h-px mt-5 mb-4"
            style={{
              background: `linear-gradient(to right, ${t.accentLine}, rgba(23,32,43,0.12), transparent)`,
            }}
            aria-hidden="true"
          />

          {/* Description */}
          <p className="text-[13px] sm:text-sm text-slate-400 leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.article>
    </div>
  );
};

/* ─── Section ────────────────────────────────────────────────────────────── */
const Education = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  /* Scroll-driven animated rail */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.3"],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    /*
     * IMPORTANT: NO overflow-hidden on this section.
     * overflow-hidden creates a new scroll container root for IntersectionObserver,
     * which prevents whileInView from triggering on child elements.
     * Use overflow-clip in index.css if clipping is needed for decorative elements.
     */
    <section
      id="education"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-slate-950 border-t border-slate-900"
      aria-labelledby="education-heading"
    >
      {/* Ambient background — contained naturally, no overflow-hidden needed */}
      <div
        className="pointer-events-none absolute inset-0 select-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(59,91,219,0.05), transparent 65%)",
        }}
      />

      <Container>
        {/* ── Heading ── */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-14 sm:mb-16"
        >
          {/* Section badge */}
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.15em] mb-4 select-none"
            style={{
              color: "#2f46b6",
              background: "rgba(59,91,219,0.08)",
              border: "1px solid rgba(59,91,219,0.2)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" aria-hidden="true" />
            05 · Education
          </span>

          <h2
            id="education-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-50 tracking-tight"
          >
            Academic Journey
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-4 leading-relaxed">
            Education that shaped my technical foundation and problem-solving mindset.
          </p>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">

            {/* Scroll-driven animated vertical rail */}
            {!shouldReduceMotion && (
              <motion.div
                className="absolute z-0 top-0 bottom-0 w-px pointer-events-none select-none"
                style={{ left: "19px", scaleY: railScaleY, transformOrigin: "top" }}
                aria-hidden="true"
              >
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(59,91,219,0.42), rgba(59,91,219,0.24), rgba(59,91,219,0.12), transparent)",
                  }}
                />
              </motion.div>
            )}

            {/* Permanent faint static rail */}
            <div
              className="absolute z-0 top-0 bottom-0 w-px pointer-events-none select-none"
              style={{
                left: "19px",
                background:
                  "linear-gradient(to bottom, rgba(23,32,43,0.18), rgba(23,32,43,0.08), transparent)",
              }}
              aria-hidden="true"
            />

            {/* Entries */}
            {educationData.map((item, index) => (
              <EducationEntry
                key={item.num}
                item={item}
                index={index}
                isLast={index === educationData.length - 1}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Education;
