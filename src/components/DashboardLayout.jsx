import { useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Icon from "./Icon";
import { useAuth } from "../auth";
import { Box, Container } from "./ui";

export const VENDOR_ITEMS = [
  ["grid", "Dashboard", "/my-account/dashboard"],
  ["doc", "Vendor Listing", "/my-account/manage-listing"],
  ["hammer", "Open Inquiries", "/my-account/tenders"],
  ["chat", "Your Inquiries", "/my-account/inquiries"],
  ["crown", "Upgrade Membership", "/my-account/upgrade-membership"],
  ["star", "Reviews", "/my-account/reviews"],
];

export const MAG_ITEMS = [
  ["doc", "Your Subscription", "/my-account/magazine/subscription"],
  ["book", "Subscribe", "/my-account/magazine/subscribe"],
  ["history", "History of Payment", "/my-account/magazine/history"],
];

export const SideIcon = ({ n }) =>
  n === "history" ? (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ) : (
    <Icon
      n={n}
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

const itemCls = (active) =>
  `flex items-center gap-[0.9rem] px-[1rem] py-[0.78rem] rounded-[0.7rem] text-[1.05rem] font-semibold w-full text-left cursor-pointer font-sans border-0 transition-colors ${
    active
      ? "bg-[#e6f8f2] text-[#219870]"
      : "bg-transparent text-[#2c3442] hover:bg-[#f5f8fa]"
  }`;

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const go = useNavigate();
  const [vendorOpen, setVendorOpen] = useState(true);
  const isMagActive = pathname.startsWith("/my-account/magazine");
  const [magOpen, setMagOpen] = useState(isMagActive);

  if (!user) return <Navigate to="/login" replace />;

  const isVendorActive = [
    "/my-account/dashboard",
    "/my-account/manage-listing",
    "/my-account/tenders",
    "/my-account/inquiries",
    "/my-account/upgrade-membership",
    "/my-account/reviews",
  ].some((p) => pathname.startsWith(p));

  return (
    <main className="bg-[#f5f7f9] py-[2.6rem] pb-[4.5rem] min-h-[calc(100vh-6.2rem)]">
      <Container className="flex flex-col md:flex-row gap-[2.2rem] items-stretch">
        <Box
          variant="card"
          className="hidden md:block w-[21.5rem] self-start shrink-0 pt-[2.2rem] pb-[1.2rem]"
        >
          <div className="text-center px-[1.6rem] pb-[1.8rem] border-b border-[#eef1f4]">
            <div className="w-[6.8rem] h-[6.8rem] rounded-full bg-[#a5dce3] border-4 border-[#e4f4f6] mx-auto mb-[1rem] grid place-items-center">
              <Icon
                n="user"
                width="34"
                height="34"
                fill="none"
                stroke="#fff"
                strokeWidth="1.8"
              />
            </div>
            <h3 className="m-0 mb-[1rem] text-[1.25rem] font-bold">
              {user.name}
            </h3>
            <NavLink
              to="/my-account/profile"
              className={({ isActive }) =>
                `inline-flex items-center gap-[0.45rem] px-[1.2rem] py-[0.42rem] rounded-[3rem] border text-[1rem] font-semibold transition-colors ${
                  isActive
                    ? "bg-[#eef9f4] border-[#8fd7bc] text-[#219870]"
                    : "bg-white border-[#e2e8f0] text-[#2c3442] hover:bg-[#f8fafc]"
                }`
              }
            >
              <SideIcon n="user" /> My Profile
            </NavLink>
          </div>

          <div className="p-[1.2rem]">
            <Link to="/vendors" className={itemCls(false)}>
              <SideIcon n="search" /> Search Vendor
            </Link>
            <NavLink
              to="/my-account/rfq"
              className={({ isActive }) => itemCls(isActive)}
            >
              <SideIcon n="doc" /> Get Quotation
            </NavLink>

            <button
              type="button"
              className={`${itemCls(false)} justify-between ${isVendorActive ? "!text-[#219870]" : ""}`}
              onClick={() => setVendorOpen(!vendorOpen)}
            >
              <span className="flex items-center gap-[0.9rem]">
                <SideIcon n="building" /> Vendor
              </span>
              <span
                className={`flex text-[#6b7280] transition-transform duration-150 ${vendorOpen ? "rotate-180" : ""}`}
              >
                <SideIcon n="down" />
              </span>
            </button>

            {vendorOpen && (
              <div className="pl-[1.6rem]">
                {VENDOR_ITEMS.map(([ic, label, to]) => (
                  <NavLink
                    key={label}
                    to={to}
                    className={({ isActive }) => itemCls(isActive)}
                  >
                    <SideIcon n={ic} /> {label}
                  </NavLink>
                ))}
              </div>
            )}

            <NavLink
              to="/my-account/favorites"
              className={({ isActive }) => itemCls(isActive)}
            >
              <SideIcon n="heart" /> My Favorites
            </NavLink>
            <NavLink
              to="/my-account/referrals"
              className={({ isActive }) => itemCls(isActive)}
            >
              <SideIcon n="share" /> Referral Program
            </NavLink>
            <button
              type="button"
              className={`${itemCls(false)} justify-between ${isMagActive ? "!text-[#219870]" : ""}`}
              onClick={() => setMagOpen(!magOpen)}
            >
              <span className="flex items-center gap-[0.9rem]">
                <SideIcon n="book" /> Magazine
              </span>
              <span
                className={`flex text-[#6b7280] transition-transform duration-150 ${magOpen ? "rotate-180" : ""}`}
              >
                <SideIcon n={magOpen ? "down" : "next"} />
              </span>
            </button>
            {magOpen && (
              <div className="pl-[1.6rem]">
                {MAG_ITEMS.map(([ic, label, to]) => (
                  <NavLink
                    key={label}
                    to={to}
                    className={({ isActive }) => itemCls(isActive)}
                  >
                    <SideIcon n={ic} /> {label}
                  </NavLink>
                ))}
              </div>
            )}
            <NavLink
              to="/my-account/support-tickets"
              className={({ isActive }) => itemCls(isActive)}
            >
              <SideIcon n="help" /> Help &amp; Support
            </NavLink>
          </div>

          <div className="border-t border-[#eef1f4] mt-[0.6rem] pt-[1rem] px-[1.2rem]">
            <button
              type="button"
              className="flex items-center gap-[0.9rem] py-[0.75rem] px-[1rem] w-full bg-transparent border-0 text-[#e53935] text-[1.05rem] font-semibold cursor-pointer font-sans rounded-[0.7rem] hover:bg-[#fef2f2]"
              onClick={() => {
                logout();
                go("/");
              }}
            >
              <SideIcon n="logout" /> Sign out
            </button>
          </div>
        </Box>

        <Box
          variant="card"
          className="flex-1 w-full py-[3rem] px-[2.4rem]"
        >
          {children}
        </Box>
      </Container>
    </main>
  );
}
