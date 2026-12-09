import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import { Banner, Box, SearchInput } from "../components/ui";

const STATUSES = [
  { label: "All Statuses", dot: null },
  { label: "New", dot: "bg-[#3b82f6]" },
  { label: "Hot", dot: "bg-[#10b981]" },
  { label: "Warm", dot: "bg-[#f97316]" },
  { label: "Cold", dot: "bg-[#64748b]" },
  { label: "Lost", dot: "bg-[#f43f5e]" },
  { label: "Won", dot: "bg-[#16a34a]" },
];

export default function Inquiries() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [open, setOpen] = useState(false);
  const ddRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ddRef.current && !ddRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const current = STATUSES.find((s) => s.label === status) || STATUSES[0];

  return (
    <DashboardLayout>
      <h2 className="text-[1.55rem] m-0 mb-[1.4rem] font-bold">Inquiries</h2>

      <Banner variant="info" className="mb-[2rem]">
        To receive inquiries from architects and designers, list your business.
      </Banner>

      <Box
        variant="bar"
        className="grid grid-cols-1 md:grid-cols-[1.6fr_0.9fr_0.9fr] gap-[1rem] items-center mb-[2rem]"
      >
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search inquiries..."
        />

        <div className="relative" ref={ddRef}>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`w-full h-[3.2rem] rounded-[0.7rem] px-[1rem] font-semibold text-[0.95rem] font-sans bg-white flex items-center justify-between cursor-pointer transition-all ${
              open
                ? "border border-brand ring-2 ring-[#229b75]/15"
                : "border border-[#e2e8f0]"
            }`}
          >
            <span className="flex items-center gap-[0.65rem] text-[#1e293b]">
              {current.dot && (
                <span className={`w-[0.65rem] h-[0.65rem] rounded-full ${current.dot}`} />
              )}
              {current.label}
            </span>
            <span
              className={`text-[#64748b] flex transition-transform duration-150 ${
                open ? "rotate-180" : ""
              }`}
            >
              <Icon
                n="down"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </span>
          </button>

          {open && (
            <div className="absolute left-0 top-[calc(100%+0.45rem)] w-full bg-white border border-[#edf1f4] rounded-[1rem] shadow-[0_0.6rem_2rem_rgba(0,0,0,0.09)] overflow-hidden z-20 py-[0.25rem]">
              {STATUSES.map((s) => {
                const active = s.label === status;
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setStatus(s.label);
                      setOpen(false);
                    }}
                    className={`w-full px-[1.1rem] py-[0.75rem] border-0 flex items-center justify-between text-left font-sans text-[0.98rem] font-semibold cursor-pointer transition-colors ${
                      active
                        ? "bg-[#e6f8f2] text-brand"
                        : "bg-white text-[#1e293b] hover:bg-[#f8fafc]"
                    }`}
                  >
                    <span className="flex items-center gap-[0.75rem]">
                      {s.dot && (
                        <span
                          className={`w-[0.65rem] h-[0.65rem] rounded-full shrink-0 ${s.dot}`}
                        />
                      )}
                      {s.label}
                    </span>
                    {active && <span className="text-brand font-bold">✓</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <input
          type="text"
          placeholder="Select Date Range"
          className="h-[3.2rem] border border-[#e2e8f0] rounded-[0.7rem] px-[1rem] font-medium text-[0.95rem] font-sans bg-white outline-none"
        />
      </Box>

      <Box variant="panel" className="overflow-hidden mb-[1.5rem]">
        <div className="flex justify-between items-center py-[1.1rem] px-[1.4rem] border-b border-[#edf1f4] font-bold text-[1.05rem]">
          <span>Inquiry Details</span>
          <span className="text-brand text-[1rem]">^</span>
        </div>
        <div className="py-[4.5rem] px-[2rem] text-center text-[#94a3b8] font-semibold text-[1rem]">
          No inquiries found matching filters.
        </div>
      </Box>

      <div className="flex items-center gap-[0.8rem] text-[0.88rem] text-[#64748b] font-bold">
        <span>SHOW</span>
        <select
          defaultValue="10"
          className="h-[2.5rem] border border-[#e2e8f0] rounded-[0.5rem] px-[0.6rem] font-semibold text-[0.92rem] font-sans bg-white"
        >
          <option>10</option>
          <option>25</option>
          <option>50</option>
        </select>
        <b className="text-[#64748b] font-semibold ml-[0.3rem]">No records</b>
      </div>
    </DashboardLayout>
  );
}
