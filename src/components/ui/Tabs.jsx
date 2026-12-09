export function Tabs({
  tabs,
  active,
  onChange,
  variant = "underline",
  className = "",
}) {
  if (variant === "pills") {
    return (
      <div className={`flex flex-wrap gap-[0.6rem] ${className}`}>
        {tabs.map((t) => {
          const id = typeof t === "string" ? t : t.id;
          const label = typeof t === "string" ? t : t.label;
          const isOn = active === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`border rounded-[0.6rem] px-[1.1rem] py-[0.5rem] font-semibold text-[0.95rem] font-sans cursor-pointer transition-colors ${
                isOn
                  ? "bg-brand border-brand text-white"
                  : "bg-white border-[#e2e8f0] text-[#334155] hover:bg-[#f8fafc]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={`flex gap-[2.2rem] ${variant === "caps" ? "border-b border-[#eef1f4]" : ""} ${className}`}
    >
      {tabs.map((t) => {
        const id = typeof t === "string" ? t : t.id;
        const label = typeof t === "string" ? t : t.label;
        const isOn = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`bg-transparent border-0 border-b-2 cursor-pointer font-sans transition-colors ${
              variant === "caps"
                ? "py-[0.8rem] font-bold text-[0.92rem] tracking-[0.03em]"
                : "py-[0.6rem] font-semibold text-[1.05rem]"
            } ${
              isOn
                ? "text-brand border-brand"
                : "text-[#64748b] border-transparent hover:text-[#1e293b]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
