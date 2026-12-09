import { Box } from "./Box";

export function EmptyState({
  icon,
  iconBg = "mint",
  title,
  description,
  action,
  className = "",
}) {
  return (
    <Box
      variant="panel"
      className={`max-w-[46rem] mx-auto my-[2rem] px-[2.6rem] py-[3.8rem] text-center ${className}`}
    >
      {icon && (
        <div
          className={`w-[5.4rem] h-[5.4rem] rounded-[1.2rem] grid place-items-center mx-auto mb-[1.6rem] ${
            iconBg === "mint" ? "bg-[#e6f8f2]" : "bg-[#f3f4f6]"
          }`}
        >
          {icon}
        </div>
      )}
      <h2 className="text-[1.55rem] m-0 mb-[0.7rem] font-bold text-ink">
        {title}
      </h2>
      <p className="text-[#6b7280] text-[1.02rem] leading-[1.6] max-w-[34rem] mx-auto mb-[2rem]">
        {description}
      </p>
      {action}
    </Box>
  );
}
