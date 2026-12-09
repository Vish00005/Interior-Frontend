import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import {
  Badge,
  Banner,
  Box,
  Button,
  EmptyState,
  Tabs,
} from "../components/ui";

const TABS = [
  { id: "current", label: "Current" },
  { id: "upgrade", label: "Upgrade" },
];

const PLANS = [
  {
    id: "free",
    name: "Free",
    badge: "✓ SELECTED PLAN",
    badgeVariant: "green",
    offVariant: "mint",
    mrp: "₹7,999",
    off: "100% OFF",
    timer: "23h 59m 55s",
    price: "Free",
    unit: "/ limited period",
    priceColor: "text-brand",
    features: [
      [true, "Vendor Profile"],
      [true, "Category Listing"],
      [true, "Company Info"],
      [true, "Direct Inquiry Form"],
      [true, "Submit Quotation to Open Inquiry"],
      [false, "Direct Call / WhatsApp"],
      [false, "Product / Service Photos"],
      [false, "Priority Placement"],
    ],
    btn: "Current Plan",
    btnVariant: "muted",
  },
  {
    id: "pro",
    name: "Professional",
    badge: "MOST POPULAR",
    badgeVariant: "green",
    offVariant: "mint",
    mrp: "₹20,000",
    off: "40% OFF",
    price: "₹12,000",
    unit: "/year",
    priceColor: "text-brand",
    features: [
      [true, "Vendor Profile"],
      [true, "Category Listing"],
      [true, "Company Info"],
      [true, "Direct Inquiry Form"],
      [true, "Direct Call / WhatsApp"],
      [true, "Submit Quotation to Open Inquiry"],
      [true, "Product / Service Photos"],
      [true, "Priority Placement"],
    ],
    btn: "Upgrade to Professional",
    btnVariant: "primary",
  },
  {
    id: "prem",
    name: "Premium",
    badge: "BEST VALUE",
    badgeVariant: "purple",
    offVariant: "purple-soft",
    mrp: "₹40,000",
    off: "37.5% OFF",
    price: "₹25,000",
    unit: "/year",
    priceColor: "text-[#7c3aed]",
    features: [
      [true, "Vendor Profile"],
      [true, "Category Listing"],
      [true, "Company Info"],
      [true, "Direct Inquiry Form"],
      [true, "Direct Call / WhatsApp"],
      [true, "Submit Quotation to Open Inquiry"],
      [true, "Product / Service Photos"],
      [true, "Placement on Top (Highest Priority)"],
      [true, "Trusted Vendor Badge"],
      [true, "Social Media Feature (1 post/reel)"],
      [true, "Website Feature (1 Blog post)"],
    ],
    btn: "Upgrade to Premium",
    btnVariant: "purple",
  },
];

export default function UpgradeMembership() {
  const [tab, setTab] = useState("upgrade");

  return (
    <DashboardLayout>
      <div className="flex justify-between items-end flex-wrap gap-[1rem] mb-[2.2rem]">
        <div>
          <h2 className="text-[1.55rem] m-0 mb-[0.2rem] font-bold">
            Membership
          </h2>
          <p className="m-0 text-[#6b7280] text-[0.98rem]">
            Company Vendor Membership Plans
          </p>
        </div>
        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {tab === "current" ? (
        <EmptyState
          title="Free Plan Active"
          description="You are currently on the Free Vendor Membership Plan. Upgrade to Professional or Premium to unlock direct calls, gallery photos, and priority placement."
          action={
            <Button size="lg" onClick={() => setTab("upgrade")}>
              View Upgrade Plans
            </Button>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[1.5rem] items-stretch">
            {PLANS.map((p) => (
              <Box
                key={p.id}
                variant="panel"
                className="relative pt-[2rem] px-[1.6rem] pb-[1.6rem] flex flex-col !border-[#e6ecf0]"
              >
                <Badge
                  variant={p.badgeVariant}
                  className="absolute -top-[0.85rem] right-[1.2rem] text-[0.75rem] tracking-[0.03em]"
                >
                  {p.badge}
                </Badge>
                <h3 className="m-0 mb-[1rem] text-[1.25rem] font-bold">
                  {p.name}
                </h3>
                <div className="flex items-center gap-[0.55rem] flex-wrap mb-[0.4rem] text-[0.9rem]">
                  <s className="text-[#9ca3af]">{p.mrp}</s>
                  <Badge variant={p.offVariant} className="text-[0.75rem]">
                    {p.off}
                  </Badge>
                  {p.timer && (
                    <small className="text-[#475569] font-semibold">
                      {p.timer}
                    </small>
                  )}
                </div>
                <div className="mb-[1.4rem] pb-[1.2rem] border-b border-[#f1f5f9]">
                  <b className={`text-[2rem] font-bold ${p.priceColor}`}>
                    {p.price}
                  </b>{" "}
                  <span className="text-[#6b7280] text-[0.92rem]">
                    {p.unit}
                  </span>
                </div>
                <ul className="list-none p-0 m-0 mb-[1.8rem] flex-1">
                  {p.features.map(([ok, label]) => (
                    <li
                      key={label}
                      className={`flex items-start gap-[0.65rem] text-[0.95rem] mb-[0.75rem] leading-[1.4] ${
                        ok ? "text-[#1e293b]" : "text-[#cbd5e1]"
                      }`}
                    >
                      <span
                        className={`font-bold ${ok ? "text-brand" : "text-[#cbd5e1]"}`}
                      >
                        {ok ? "✓" : "⊗"}
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={p.btnVariant}
                  disabled={p.id === "free"}
                  className="w-full h-[3.3rem] text-[1rem]"
                >
                  {p.btn}
                </Button>
              </Box>
            ))}
          </div>

          <p className="text-[0.95rem] text-[#6b7280] mt-[1.8rem] mb-[1rem]">
            Need help with payments or plans?{" "}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-brand font-semibold"
            >
              Go to Support Desk
            </a>
          </p>

          <Banner variant="blue" className="text-[0.94rem]">
            Payments are processed securely via Razorpay. All paid plans are
            valid for <b>365 days</b> from the date of activation. After expiry,
            your listing will automatically revert to Free plan benefits until
            renewed.
          </Banner>
        </>
      )}
    </DashboardLayout>
  );
}
