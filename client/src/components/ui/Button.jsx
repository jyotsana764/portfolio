const Button = ({
  children,
  href,
  onClick,
  className = "",
  downloadName,
}) => {
  return (
    <a
      href={href}
      onClick={onClick}
      download={downloadName}
      className={`inline-flex items-center justify-center rounded-xl bg-cyan-500 px-6 py-3 text-white font-semibold transition-all duration-300 hover:bg-cyan-400 hover:scale-105 ${className}`}
    >
      {children}
    </a>
  );
};

export default Button;