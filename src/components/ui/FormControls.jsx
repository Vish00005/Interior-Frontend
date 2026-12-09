import Icon from "../Icon";

const BASE_CTRL =
  "w-full h-[3.6rem] border border-[#e2e8f0] rounded-[0.7rem] px-[1.2rem] font-medium text-[1.05rem] font-sans text-[#1e293b] bg-white outline-none focus:border-brand transition-colors";

export function FormField({
  label,
  required,
  hint,
  extra,
  className = "",
  children,
}) {
  return (
    <div className={`mb-[1.5rem] ${className}`}>
      {(label || extra) && (
        <div className="flex justify-between items-center mb-[0.55rem]">
          {label && (
            <label className="block text-[1rem] font-semibold text-[#1e293b]">
              {label}{" "}
              {required && <b className="text-[#e53935] font-semibold">*</b>}
              {hint && (
                <span className="text-[#6b7280] font-normal ml-[0.25rem]">
                  {hint}
                </span>
              )}
            </label>
          )}
          {extra}
        </div>
      )}
      {children}
    </div>
  );
}

export function InputControl({ className = "", readOnly, ...props }) {
  return (
    <input
      readOnly={readOnly}
      className={`${BASE_CTRL} ${readOnly ? "!bg-[#f4f6f8] font-semibold" : ""} ${className}`}
      {...props}
    />
  );
}

export function SelectControl({ className = "", children, ...props }) {
  return (
    <select className={`${BASE_CTRL} ${className}`} {...props}>
      {children}
    </select>
  );
}

export function TextareaControl({ className = "", ...props }) {
  return (
    <textarea
      className={`w-full border border-[#e2e8f0] rounded-[0.7rem] px-[1.2rem] py-[1rem] font-medium text-[1.05rem] font-sans text-[#1e293b] bg-white outline-none resize-y focus:border-brand ${className}`}
      {...props}
    />
  );
}

export function UploadBox({
  title,
  subtitle,
  accept,
  multiple,
  horizontal,
  className = "",
}) {
  return (
    <label
      className={`flex ${horizontal ? "flex-row gap-[1rem] text-left" : "flex-col gap-[0.35rem] text-center"} items-center justify-center border-[1.5px] border-dashed border-[#d1d5db] rounded-[0.8rem] py-[2rem] px-[1rem] cursor-pointer bg-[#fafbfc] hover:border-brand transition-colors ${className}`}
    >
      <input type="file" accept={accept} multiple={multiple} hidden />
      <span className="text-brand text-[1.3rem] font-bold">↑</span>
      <div>
        <b className="block text-[1rem] text-[#1e293b]">{title}</b>
        {subtitle && (
          <small className="block text-[0.88rem] text-[#6b7280]">
            {subtitle}
          </small>
        )}
      </div>
    </label>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}) {
  return (
    <div
      className={`flex items-center gap-[0.7rem] border border-[#e2e8f0] rounded-[0.7rem] px-[1rem] h-[3.2rem] bg-white ${className}`}
    >
      <Icon
        n="search"
        width="15"
        height="15"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="2"
      />
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="border-0 outline-none w-full font-medium text-[0.98rem] font-sans bg-transparent text-[#1e293b]"
      />
    </div>
  );
}
