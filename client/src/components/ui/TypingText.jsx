import { useState, useEffect } from "react";

const roles = [
  "Full Stack MERN Developer",
  "MCA Student at SRMIST",
  "Building with React and Node.js",
  "Learning by making real projects",
];

const TypingText = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("Full Stack MERN");
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentFullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, reducedMotion]);

  const activeText = reducedMotion ? roles[0] : displayText;

  return (
    <div className="min-h-[2.5rem] flex items-center">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-cyan-400 leading-tight font-heading">
        <span>{activeText}</span>
        {!reducedMotion && (
          <span className="inline-block w-0.5 h-6 sm:h-7 bg-cyan-400 ml-1.5 animate-pulse align-middle" />
        )}
      </h2>
    </div>
  );
};

export default TypingText;
