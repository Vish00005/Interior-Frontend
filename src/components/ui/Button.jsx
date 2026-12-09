import { Link } from "react-router-dom";

const VARIANTS = {
  primary: "bg-brand text-white hover:bg-[#1c8564] border-0",
  auth: "w-full h-[3.9rem] bg-[#3a7455] text-white rounded-[1rem] font-bold text-[1.2rem] shadow-[0_0.4rem_1rem_rgba(58,116,85,0.3)] border-0",
  purple: "bg-[#7c3aed] text-white hover:bg-[#6d28d9] border-0",
  outline: "bg-white text-brand border border-[#9bd9c4] hover:bg-[#eef9f4]",
  soft: "bg-[#f1f5f9] text-[#334155] hover:bg-[#e2e8f0] border-0",
  muted: "bg-[#f1f5f9] text-[#64748b] cursor-default border-0",
  danger: "bg-transparent text-[#e53935] hover:bg-[#fef2f2] border-0",
  chip: "bg-[#f1f5f9] text-[#334155] hover:bg-[#e6f8f2] hover:text-brand border-0",
};

const SIZES = {
  xs: "px-[0.75rem] py-[0.3rem] text-[0.9rem] rounded-[0.5rem]",
  sm: "px-[1.3rem] py-[0.55rem] text-[0.95rem] rounded-[0.65rem]",
  md: "px-[1.8rem] py-[0.85rem] text-[1.05rem] rounded-[0.7rem]",
  lg: "px-[2rem] py-[0.9rem] text-[1.08rem] rounded-[0.7rem]",
};

export function Button({
  variant = "primary",
  size = "md",
  to,
  className = "",
  type = "button",
  children,
  ...props
}) {
  const cls = `inline-flex items-center justify-center gap-[0.5rem] font-semibold font-sans cursor-pointer transition-colors whitespace-nowrap ${VARIANTS[variant] || VARIANTS.primary} ${variant === "auth" ? "" : SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} {...props}>
      {children}
    </button>
  );
}
