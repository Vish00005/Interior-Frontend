import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import { Badge, Box, Button } from "../components/ui";

const OPTIONS = [
  {
    title: "Yearly Subscription",
    badge: "POPULAR",
    badgeCls: "bg-brand text-white",
    sub: "EARLY SUBSCRIBER OFFER",
    subCls: "text-[#64748b]",
    desc: "4 Print issues delivered straight to your door.",
    borderCls: "border-l-4 border-l-brand",
    icoBg: "bg-[#e6f8f2] text-brand",
    ico: "book",
    priceLabel: "SUBSCRIPTION FEE",
    price: "₹999",
    unit: "/ year",
    mrp: "₹999",
    note: "You save 30% instantly",
    noteCls: "text-brand",
    features: [
      "4 Print Editions per Year",
      "GST & Delivery Included",
      "Instant dispatch tracking",
    ],
    checkCls: "text-brand",
    btn: "Subscribe Now →",
    btnCls: "bg-brand hover:bg-[#1c8564] text-white",
  },
  {
    title: "Recent Magazine Order",
    badge: "SINGLE ISSUE",
    badgeCls: "bg-[#ede9fe] text-[#5b21b6]",
    sub: "EDITION: DECEMBER 2026",
    subCls: "text-[#5b21b6]",
    desc: "Buy physical print copies of current issue.",
    borderCls: "border-l-4 border-l-[#4f46e5]",
    icoBg: "bg-[#ede9fe] text-[#4f46e5]",
    ico: "doc",
    priceLabel: "PRICE PER COPY",
    price: "₹399",
    unit: "/ copy",
    note: "Premium print quality",
    noteCls: "text-[#4f46e5]",
    features: [
      "Physical Copy Delivered",
      "Architect & Designer Features",
      "Industry insights and trends",
    ],
    checkCls: "text-[#4f46e5]",
    btn: "Order Now →",
    btnCls: "bg-[#4f46e5] hover:bg-[#4338ca] text-white",
  },
  {
    title: "Sample Magazine",
    badge: "FREE PREVIEW",
    badgeCls: "bg-[#fef3c7] text-[#b45309]",
    sub: "DIGITAL EDITION",
    subCls: "text-[#d97706]",
    desc: "Download a free sample issue of TII Magazine to preview our architecture and local designer spotlights before subscribing.",
    borderCls: "border-l-4 border-l-[#f59e0b]",
    icoBg: "bg-[#fef3c7] text-[#d97706]",
    ico: "doc",
    features: [
      "Architect & designer features",
      "Project showcase previews",
      "100% Free digital download",
    ],
    checkCls: "text-[#d97706]",
    btn: "Download PDF →",
    btnCls: "bg-[#f59e0b] hover:bg-[#d97706] text-white",
  },
];

export default function MagazineSubscribe() {
  return (
    <DashboardLayout>
      <h2 className="text-[1.55rem] m-0 mb-[0.25rem] font-bold">
        TII Magazine
      </h2>
      <p className="m-0 mb-[2rem] text-[#6b7280] text-[0.98rem]">
        Choose a subscription option below to stay updated with design trends.
      </p>

      <div className="flex flex-col gap-[1.6rem] mb-[2rem]">
        {OPTIONS.map((o) => (
          <Box
            key={o.title}
            variant="panel"
            className={`p-[1.8rem_2rem] grid grid-cols-1 md:grid-cols-[1.5fr_0.9fr_1.1fr_auto] gap-[1.5rem] items-center ${o.borderCls}`}
          >
            <div className="flex items-start gap-[1.2rem]">
              <span
                className={`w-[3.4rem] h-[3.4rem] rounded-[0.8rem] grid place-items-center shrink-0 ${o.icoBg}`}
              >
                <Icon
                  n={o.ico}
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                />
              </span>
              <div>
                <div className="flex items-center gap-[0.6rem] flex-wrap mb-[0.2rem]">
                  <h3 className="m-0 text-[1.15rem] font-bold">{o.title}</h3>
                  <Badge className={o.badgeCls}>{o.badge}</Badge>
                </div>
                <span
                  className={`block text-[0.75rem] font-bold tracking-[0.04em] mb-[0.35rem] ${o.subCls}`}
                >
                  {o.sub}
                </span>
                <p className="m-0 text-[#64748b] text-[0.92rem] leading-[1.45]">
                  {o.desc}
                </p>
              </div>
            </div>

            <div>
              {o.price && (
                <>
                  <span className="block text-[0.75rem] font-bold tracking-[0.04em] text-[#64748b] mb-[0.25rem]">
                    {o.priceLabel}
                  </span>
                  <div className="flex items-baseline gap-[0.4rem]">
                    <b className="text-[1.45rem] font-bold text-ink">
                      {o.price}
                    </b>
                    <span className="text-[0.88rem] text-[#64748b]">
                      {o.unit}
                    </span>
                    {o.mrp && (
                      <s className="text-[0.85rem] text-[#9ca3af] ml-[0.2rem]">
                        {o.mrp}
                      </s>
                    )}
                  </div>
                  <small className={`block text-[0.82rem] font-semibold mt-[0.2rem] ${o.noteCls}`}>
                    {o.note}
                  </small>
                </>
              )}
            </div>

            <ul className="list-none p-0 m-0">
              {o.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-[0.55rem] text-[0.92rem] text-[#334155] mb-[0.45rem] last:mb-0"
                >
                  <span className={`font-bold ${o.checkCls}`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <Button className={o.btnCls}>{o.btn}</Button>
          </Box>
        ))}
      </div>

      <p className="text-[0.95rem] text-[#6b7280] m-0">
        Need help with payments or plans?{" "}
        <Link
          to="/my-account/support-tickets"
          className="text-brand font-semibold"
        >
          Go to Support Desk
        </Link>
      </p>
    </DashboardLayout>
  );
}
