const Button = ({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  downloadName,
  target,
  rel,
  type = "button",
  disabled = false,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 select-none active:scale-[0.98]";

  const sizeStyles = {
    sm: "h-9 px-3.5 text-xs rounded-lg gap-1.5",
    md: "h-11 px-5 text-sm rounded-xl gap-2",
    lg: "h-12 px-6 text-base rounded-xl gap-2.5",
  }[size] || "h-11 px-5 text-sm rounded-xl gap-2";

  const variantStyles = {
    primary:
      "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]",
    secondary:
      "bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-slate-500 shadow-sm",
    outline:
      "bg-transparent hover:bg-cyan-500/10 text-cyan-400 border border-cyan-500/40 hover:border-cyan-400",
    ghost:
      "bg-transparent hover:bg-slate-850 text-slate-300 hover:text-white",
  }[variant] || variantStyles.primary;

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        download={downloadName}
        target={target}
        rel={target === "_blank" && !rel ? "noopener noreferrer" : rel}
        className={combinedClasses}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;