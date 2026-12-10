import { useState } from "react";
import Icon from "./Icon";

export const AuthLeft = ({ title, text }) => (
  <div className="hidden md:flex w-1/2 bg-[radial-gradient(circle_at_30%_30%,#3d6b4f,#2a4938_70%)] text-white p-[5rem] flex-col justify-center">
    <h1 className="text-[3.5rem] font-bold leading-[1.15] max-w-[34rem] m-0">
      {title}
    </h1>
    <p className="text-[1.2rem] text-white/85 max-w-[36rem] leading-[1.6] mt-[1.4rem] mb-[3rem]">
      {text}
    </p>
    <div className="flex gap-[4rem] pt-[2.2rem] border-t border-white/15 max-w-[36rem]">
      <div>
        <b className="block text-[2.4rem] leading-[1.1]">2,500+</b>
        <span className="text-[0.85rem] tracking-[0.12em] text-white/75">
          VENDORS
        </span>
      </div>
      <div>
        <b className="block text-[2.4rem] leading-[1.1]">50+</b>
        <span className="text-[0.85rem] tracking-[0.12em] text-white/75">
          CITIES
        </span>
      </div>
    </div>
  </div>
);

export const Field = ({ label, error, children, className = "mb-[1.4rem]" }) => (
  <div className={className}>
    <label className="block text-[1.05rem] font-semibold mb-[0.55rem] text-ink">
      {label} <b className="text-[#d92d20] font-semibold">*</b>
    </label>
    {children}
    {error && (
      <p className="text-[#d92d20] text-[0.9rem] font-medium mt-[0.35rem] mb-0">
        {error}
      </p>
    )}
  </div>
);

export const Input = ({ icon, type = "text", ...p }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="flex items-center border-[1.5px] border-[#dfe5ec] rounded-[1rem] h-[3.8rem] px-[1.2rem] bg-white gap-[0.9rem] focus-within:border-[#3a7455]">
      <span className="text-[#94a3b8] flex">
        <Icon
          n={icon}
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </span>
      <input
        type={isPassword && show ? "text" : type}
        className="flex-1 min-w-0 border-0 outline-none bg-transparent font-sans text-[1.15rem] text-ink"
        {...p}
      />
      {isPassword && (
        <button
          type="button"
          className="text-[#94a3b8] flex bg-transparent border-0 cursor-pointer p-0"
          onClick={() => setShow(!show)}
        >
          <Icon
            n="eye"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </button>
      )}
    </div>
  );
};

export const Select = ({ icon, children, ...p }) => (
  <div className="relative flex items-center border-[1.5px] border-[#dfe5ec] rounded-[1rem] h-[3.8rem] px-[1.2rem] bg-white gap-[0.9rem] focus-within:border-[#3a7455]">
    <span className="text-[#94a3b8] flex">
      <Icon
        n={icon}
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </span>
    <select
      className="flex-1 min-w-0 border-0 outline-none bg-transparent font-sans text-[1.15rem] text-ink appearance-none pr-[1.5rem] cursor-pointer"
      {...p}
    >
      {children}
    </select>
    <i className="w-[0.55rem] h-[0.55rem] border-r-2 border-b-2 border-[#64748b] rotate-45 -translate-y-[0.15rem] pointer-events-none" />
  </div>
);
