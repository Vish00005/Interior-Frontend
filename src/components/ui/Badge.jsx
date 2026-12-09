const BADGE_VARIANTS = {
  green: "bg-brand text-white",
  purple: "bg-[#7c3aed] text-white",
  mint: "bg-[#e6f8f2] text-brand",
  "purple-soft": "bg-[#f3e8ff] text-[#7c3aed]",
  neutral: "bg-[#f1f5f9] text-[#475569]",
};

export function Badge({ variant = "mint", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center font-bold text-[0.8rem] px-[0.7rem] py-[0.25rem] rounded-[0.45rem] ${BADGE_VARIANTS[variant] || BADGE_VARIANTS.mint} ${className}`}
    >
      {children}
    </span>
  );
}

const BANNER_VARIANTS = {
  info: "bg-[#f5f8fb] border-[#edf2f7] text-[#334155]",
  warn: "bg-[#fffbeb] border-[#fde68a] text-[#92400e]",
  blue: "bg-[#eff6ff] border-[#dbeafe] text-[#1e40af]",
};

const ICON_VARIANTS = {
  info: "border-[#64748b] text-[#64748b]",
  warn: "border-[#d97706] text-[#d97706]",
  blue: "border-[#1e40af] text-[#1e40af]",
};

export function Banner({ variant = "info", title, className = "", children }) {
  return (
    <div
      className={`flex items-start gap-[0.9rem] border rounded-[0.85rem] px-[1.4rem] py-[1rem] text-[0.98rem] leading-[1.5] ${BANNER_VARIANTS[variant]} ${className}`}
    >
      <span
        className={`w-[1.6rem] h-[1.6rem] rounded-full border-[1.5px] grid place-items-center text-[0.85rem] font-bold shrink-0 mt-[0.1rem] ${ICON_VARIANTS[variant]}`}
      >
        {variant === "warn" ? "!" : "i"}
      </span>
      <div>
        {title && <b className="block text-[#78350f] mb-[0.2rem]">{title}</b>}
        {children}
      </div>
    </div>
  );
}
