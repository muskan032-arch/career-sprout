import { Link } from "react-router-dom";

function Button({
  children,
  to,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
}) {

  const variants = {
    primary:
      "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm hover:shadow-md",

    secondary:
      "bg-white text-emerald-700 border border-emerald-600 hover:bg-emerald-50",

    dark:
      "bg-slate-900 text-white hover:bg-slate-800",

    gold:
      "bg-amber-400 text-slate-900 hover:bg-amber-500",
  };

  const classes = `
    inline-flex items-center justify-center
    px-6 py-3 rounded-xl
    font-semibold text-sm
    transition-all duration-200
    ${variants[variant]}
    ${className}
  `;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}

export default Button;