const BOX_VARIANTS = {
  card: "bg-white rounded-[1.2rem] border border-[#eaedf0] shadow-[0_0.2rem_1rem_rgba(0,0,0,0.03)]",
  panel: "bg-white rounded-[1.2rem] border border-[#edf1f4]",
  soft: "bg-[#f8fafc] rounded-[0.8rem] border border-[#e2e8f0]",
  bar: "bg-white rounded-[1rem] border border-[#edf1f4] px-[1.4rem] py-[1.1rem]",
};

export function Box({ variant = "card", className = "", children, ...props }) {
  return (
    <div
      className={`${BOX_VARIANTS[variant] || BOX_VARIANTS.card} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

const CONTAINER_VARIANTS = {
  main: "w-[92%] md:w-[69.2%] max-w-[1300px] mx-auto",
  wide: "w-[92%] md:w-[88.5%] max-w-[1700px] mx-auto",
};

export function Container({ variant = "main", className = "", children, ...props }) {
  return (
    <div
      className={`${CONTAINER_VARIANTS[variant] || CONTAINER_VARIANTS.main} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
