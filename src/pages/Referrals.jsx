import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import { Badge, Box } from "../components/ui";

const CODE = "TIIDDLQJ";
const LINK = "https://vendor.topinteriorsindia.com/sign-up?ref=TIIDDLQJ";

const STATS = [
  ["user", "ACCOUNTS REFERRED", "0", "bg-[#eef9f4] text-brand"],
  ["building", "LISTINGS CREATED", "0", "bg-[#e6f8f2] text-brand"],
  ["crown", "PAID MEMBERSHIPS", "0", "bg-[#fef9c3] text-[#d97706]"],
];

export default function Referrals() {
  const [copied, setCopied] = useState("");

  const copy = (label, text) => {
    navigator.clipboard?.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <DashboardLayout>
      <div className="flex items-center gap-[0.8rem] mb-[1.6rem]">
        <span className="w-[3.2rem] h-[3.2rem] rounded-[0.8rem] bg-[#e6f8f2] grid place-items-center">
          <Icon
            n="share"
            width="18"
            height="18"
            fill="none"
            stroke="#229b75"
            strokeWidth="1.9"
          />
        </span>
        <h2 className="m-0 text-[1.45rem] font-bold">Referral Program</h2>
      </div>

      <div className="bg-gradient-to-r from-[#f1faf6] to-[#e9f7f2] border border-[#d5ede4] rounded-[1.1rem] p-[2rem] grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-[2rem] items-center mb-[2rem]">
        <div>
          <Badge variant="mint" className="mb-[1rem] rounded-full px-[0.9rem]">
            Share &amp; Grow Your Network
          </Badge>
          <h3 className="text-[1.45rem] font-bold m-0 mb-[0.8rem] leading-[1.3]">
            Invite Vendors, Suppliers, Architects &amp; Interior Designers
          </h3>
          <p className="text-[#475569] text-[0.96rem] leading-[1.6] m-0 mb-[1.4rem]">
            Share your referral code or link. When peers sign up, their profile,
            listing activity, and membership will automatically track right here
            in your dashboard.
          </p>
          <span className="block text-[0.78rem] font-bold tracking-[0.06em] text-[#64748b] mb-[0.6rem]">
            QUICK SHARE VIA:
          </span>
          <div className="flex gap-[0.6rem]">
            {["💬", "in", "𝕏", "f", "✉", "🔗"].map((ic, i) => (
              <button
                key={i}
                type="button"
                onClick={() => copy("link", LINK)}
                className="w-[2.8rem] h-[2.8rem] rounded-[0.6rem] bg-white border border-[#e2e8f0] grid place-items-center text-[1rem] font-bold text-[#334155] cursor-pointer hover:border-brand"
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        <Box variant="panel" className="p-[1.5rem]">
          <label className="block text-[0.75rem] font-bold tracking-[0.06em] text-[#64748b] mb-[0.45rem]">
            YOUR UNIQUE REFERRAL CODE
          </label>
          <div className="flex items-center gap-[0.6rem] mb-[1.1rem]">
            <div className="flex-1 bg-[#eef9f4] border border-[#cceee0] rounded-[0.65rem] px-[1rem] py-[0.65rem] font-mono font-bold text-brand text-[1.1rem] tracking-[0.06em]">
              {CODE}
            </div>
            <button
              type="button"
              onClick={() => copy("code", CODE)}
              className="w-[3rem] h-[3rem] rounded-[0.65rem] bg-brand text-white border-0 cursor-pointer font-bold"
              title="Copy code"
            >
              {copied === "code" ? "✓" : "❐"}
            </button>
          </div>

          <label className="block text-[0.75rem] font-bold tracking-[0.06em] text-[#64748b] mb-[0.45rem]">
            SHAREABLE REFERRAL LINK
          </label>
          <div className="flex items-center gap-[0.6rem] mb-[0.9rem]">
            <input
              readOnly
              value={LINK}
              className="flex-1 min-w-0 bg-[#f8fafc] border border-[#e2e8f0] rounded-[0.65rem] px-[0.9rem] py-[0.65rem] text-[0.9rem] text-[#334155] outline-none"
            />
            <button
              type="button"
              onClick={() => copy("link", LINK)}
              className="w-[3rem] h-[3rem] rounded-[0.65rem] bg-brand text-white border-0 cursor-pointer font-bold shrink-0"
              title="Copy link"
            >
              {copied === "link" ? "✓" : "❐"}
            </button>
          </div>

          <p className="m-0 text-[0.82rem] text-[#64748b]">
            Accounts registered via your link or code are permanently linked to
            you.
          </p>
        </Box>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[1.4rem]">
        {STATS.map(([ic, label, val, cls]) => (
          <Box
            key={label}
            variant="panel"
            className="p-[1.3rem_1.5rem] flex items-center gap-[1rem]"
          >
            <span
              className={`w-[3.2rem] h-[3.2rem] rounded-[0.8rem] grid place-items-center shrink-0 ${cls}`}
            >
              <Icon
                n={ic}
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
              />
            </span>
            <div>
              <span className="block text-[0.75rem] font-bold tracking-[0.05em] text-[#64748b]">
                {label}
              </span>
              <b className="text-[1.45rem] font-bold text-ink">{val}</b>
            </div>
          </Box>
        ))}
      </div>
    </DashboardLayout>
  );
}
