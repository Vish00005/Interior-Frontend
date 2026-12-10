import { useState, useEffect } from "react";
import { STATES, citiesOf } from "../data";

const FIELDS = [
  ["state", "State"],
  ["city", "City"],
  ["cat", "Category"],
];

export default function Fields({ vals, set, cats, className = "" }) {
  const [openField, setOpenField] = useState(null);
  const [typed, setTyped] = useState(false);

  useEffect(() => {
    const closeOnOutsideClick = (e) => {
      if (!e.target.closest(".f-box")) setOpenField(null);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  function getOptions(key) {
    if (key === "state") return STATES;
    if (key === "city") return citiesOf(vals.state);
    return cats;
  }

  function handleChange(key, value) {
    const next = { ...vals, [key]: value };
    if (key === "state") next.city = "";
    set(next);
  }

  return FIELDS.map(([key, placeholder]) => {
    const isOpen = openField === key;
    const query = typed && isOpen ? vals[key].toLowerCase() : "";
    const list = getOptions(key).filter((item) =>
      item.toLowerCase().includes(query),
    );

    return (
      <div
        key={key}
        className={`f-box relative flex-1 min-w-0 flex items-center ${key !== "cat" ? "after:content-[''] after:absolute after:right-0 after:top-[0.45rem] after:bottom-[0.45rem] after:border-r after:border-[#e3e3e3]" : ""} ${className}`}
      >
        <input
          placeholder={placeholder}
          autoComplete="off"
          value={vals[key]}
          className="w-full h-full border-0 outline-none bg-transparent pl-[0.9rem] pr-[1.8rem] md:pl-[2.1rem] md:pr-[3rem] font-semibold text-[0.98rem] md:text-[1.1rem] font-sans text-[#555] placeholder-[#555] cursor-pointer min-w-0"
          onFocus={() => {
            setTyped(false);
            setOpenField(key);
          }}
          onChange={(e) => {
            handleChange(key, e.target.value);
            setTyped(true);
            setOpenField(key);
          }}
        />
        <i
          className={`absolute right-[0.65rem] md:right-[1.3rem] top-1/2 w-[0.45rem] h-[0.45rem] md:w-[0.55rem] md:h-[0.55rem] border-solid border-[#888] border-r-[1.5px] border-b-[1.5px] pointer-events-none transition-transform duration-150 ${
            isOpen
              ? "-translate-y-[30%] -rotate-[135deg]"
              : "-translate-y-[70%] rotate-45"
          }`}
        />
        {isOpen && (
          <div
            className="absolute top-full left-0 w-full max-h-[16.7rem] overflow-y-auto bg-white rounded-[0.9rem] shadow-[0_0.5rem_1.6rem_rgba(0,0,0,0.2)] py-[0.3rem] text-left z-20"
            onMouseDown={(e) => {
              const link = e.target.closest("a");
              if (!link) return;
              e.preventDefault();
              handleChange(key, link.textContent);
              setOpenField(null);
              document.activeElement.blur();
            }}
          >
            {list.length ? (
              list.map((item) => (
                <a
                  key={item}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="block h-[2.78rem] leading-[2.78rem] px-[1.05rem] font-semibold text-[1.05rem] text-[#333] hover:bg-[#eef7f4]"
                >
                  {item}
                </a>
              ))
            ) : (
              <em className="block py-[0.8rem] px-[1.05rem] text-[#888] not-italic">
                No results
              </em>
            )}
          </div>
        )}
      </div>
    );
  });
}
