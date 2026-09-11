const SectionTitle = ({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
}) => {
  const alignClasses = {
    center: "text-center items-center",
    left: "text-left items-start",
  }[align] || "text-center items-center";

  return (
    <div className={`flex flex-col ${alignClasses} mb-12 sm:mb-16 ${className}`}>
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
          {badge}
        </span>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight mt-3 font-heading">
        {title}
      </h2>

      {subtitle && (
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-3.5 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;