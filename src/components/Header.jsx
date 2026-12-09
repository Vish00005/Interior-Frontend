import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useAuth } from "../auth";
import Icon from "./Icon";
import { Container } from "./ui";
import { MAG_ITEMS, SideIcon, VENDOR_ITEMS } from "./DashboardLayout";

const NAV = [
  ["/", "Home", "home"],
  ["/vendors", "Vendors", "search"],
  ["/architects", "Architects/Designers", "building"],
  ["/my-account/tenders", "Open Inquiries", "hammer"],
];

const linkCls = (active) =>
  `flex items-center gap-[0.9rem] px-[1rem] py-[0.72rem] rounded-[0.7rem] text-[1.05rem] font-semibold transition-colors ${
    active
      ? "bg-[#e6f8f2] text-[#219870]"
      : "text-[#2c3442] hover:bg-[#f5f8fa]"
  }`;

export default function Header() {
  const { user, logout } = useAuth();
  const [q, setQ] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [mobSearch, setMobSearch] = useState(false);
  const [vendorOpen, setVendorOpen] = useState(true);
  const [magOpen, setMagOpen] = useState(false);
  const { pathname } = useLocation();
  const go = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    setMobSearch(false);
    setDrawer(false);
    go("/vendors", { state: { state: "", city: "", cat: "", q: q.trim() } });
  };

  const close = () => setDrawer(false);

  return (
    <>
      <header className="bg-white sticky top-0 z-20 border-b border-[#f1f5f9] md:border-0">
        <Container className="flex items-center justify-between md:justify-start h-[5.2rem] md:h-[6.2rem]">
          <Link to="/" onClick={close}>
            <img
              className="w-[8rem] md:w-[9.4rem] h-auto block brightness-0"
              src={logo}
              alt="Top Interiors India"
            />
          </Link>

          <nav className="hidden md:flex gap-[3rem] font-semibold text-[1.32rem] mx-auto whitespace-nowrap">
            {NAV.map(([to, t]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => (isActive ? "text-g" : "")}
              >
                {t}
              </NavLink>
            ))}
          </nav>

          <form
            onSubmit={onSearch}
            className="hidden md:flex items-center gap-[0.45rem] border border-line rounded-[3rem] py-[0.55rem] px-[1.1rem] w-[12.2rem] bg-white focus-within:border-g"
          >
            <Icon
              n="search"
              width="14"
              height="14"
              fill="none"
              stroke="#8a929e"
              strokeWidth="2"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Listings"
              className="border-0 outline-none bg-transparent text-[#334155] placeholder-[#8a929e] text-[1.02rem] font-sans w-full min-w-0"
            />
          </form>

          {user ? (
            <Link
              className="hidden md:inline-flex items-center gap-[0.65rem] border border-line hover:border-g rounded-[3rem] py-[0.38rem] pr-[1.15rem] pl-[0.45rem] font-semibold text-[1.05rem] ml-[1rem] bg-white whitespace-nowrap"
              to="/my-account/profile"
            >
              <span className="w-[2.3rem] h-[2.3rem] rounded-full bg-[#e6f6f0] text-[#269f79] grid place-items-center">
                <Icon
                  n="user"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </span>
              {user.name}
            </Link>
          ) : (
            <div className="hidden md:flex font-semibold gap-[1.1rem] text-[1.18rem] ml-[1.3rem] items-center">
              <Link to="/sign-up">Sign Up</Link>
              <i className="h-[1.5rem] border-l border-[#d6dbe0]" />
              <Link to="/login">Login</Link>
            </div>
          )}

          <div className="flex md:hidden items-center gap-[1rem]">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setMobSearch(!mobSearch)}
              className="bg-transparent border-0 p-[0.3rem] text-brand cursor-pointer flex"
            >
              <Icon
                n="search"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </button>

            {!user && (
              <Link
                to="/login"
                className="border border-[#b7e4d3] text-brand font-semibold text-[0.98rem] px-[0.95rem] py-[0.35rem] rounded-[0.6rem]"
              >
                Login
              </Link>
            )}

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setDrawer(true)}
              className="bg-transparent border-0 p-[0.3rem] text-ink cursor-pointer flex"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </Container>

        {mobSearch && (
          <div className="md:hidden px-[4%] pb-[1rem] bg-white">
            <form
              onSubmit={onSearch}
              className="flex items-center gap-[0.6rem] border border-line rounded-[0.8rem] px-[1rem] h-[3.4rem] bg-[#f8fafc]"
            >
              <Icon
                n="search"
                width="16"
                height="16"
                fill="none"
                stroke="#8a929e"
                strokeWidth="2"
              />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search Listings..."
                autoFocus
                className="border-0 outline-none bg-transparent text-ink text-[1rem] font-sans w-full"
              />
            </form>
          </div>
        )}
      </header>

      {drawer && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={close}
          />
          <aside className="relative z-10 w-[82%] max-w-[24rem] bg-white h-full overflow-y-auto flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-[1.4rem] py-[1.2rem] border-b border-[#eef1f4]">
              {user ? (
                <div className="flex items-center gap-[0.9rem]">
                  <div className="w-[3.4rem] h-[3.4rem] rounded-full bg-[#e6f8f2] border border-[#b7e4d3] text-brand grid place-items-center shrink-0">
                    <Icon
                      n="user"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                  </div>
                  <div>
                    <b className="block text-[1.1rem] text-ink leading-[1.2]">
                      {user.name}
                    </b>
                    <Link
                      to="/my-account/profile"
                      onClick={close}
                      className="inline-flex items-center gap-[0.35rem] text-brand font-semibold text-[0.92rem] mt-[0.2rem]"
                    >
                      <SideIcon n="user" /> My Profile
                    </Link>
                  </div>
                </div>
              ) : (
                <img
                  className="w-[7.8rem] h-auto block brightness-0"
                  src={logo}
                  alt="Top Interiors India"
                />
              )}

              <button
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="bg-transparent border-0 text-[#64748b] text-[1.6rem] leading-none cursor-pointer p-[0.2rem]"
              >
                ✕
              </button>
            </div>

            <div className="p-[1.2rem] flex-1">
              <span className="block px-[1rem] mb-[0.4rem] text-[0.78rem] font-bold tracking-[0.08em] text-[#94a3b8]">
                EXPLORE
              </span>
              {NAV.map(([to, label, ic]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={close}
                  className={({ isActive }) => linkCls(isActive)}
                >
                  {ic === "home" ? (
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M3 10.5L12 3l9 7.5V21a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V10.5z" />
                    </svg>
                  ) : (
                    <SideIcon n={ic} />
                  )}
                  {label}
                </NavLink>
              ))}

              {user ? (
                <>
                  <span className="block px-[1rem] mt-[1.2rem] mb-[0.4rem] text-[0.78rem] font-bold tracking-[0.08em] text-[#94a3b8]">
                    ACCOUNT
                  </span>
                  <NavLink
                    to="/my-account/rfq"
                    onClick={close}
                    className={({ isActive }) => linkCls(isActive)}
                  >
                    <SideIcon n="doc" /> Get Quotation
                  </NavLink>

                  <button
                    type="button"
                    onClick={() => setVendorOpen(!vendorOpen)}
                    className={`${linkCls(false)} w-full justify-between bg-[#f8fafc] border-0 cursor-pointer font-sans`}
                  >
                    <span className="flex items-center gap-[0.9rem]">
                      <SideIcon n="building" /> Vendor
                    </span>
                    <span
                      className={`flex text-[#6b7280] transition-transform ${vendorOpen ? "rotate-180" : ""}`}
                    >
                      <SideIcon n="down" />
                    </span>
                  </button>
                  {vendorOpen && (
                    <div className="pl-[1.4rem]">
                      {VENDOR_ITEMS.map(([ic, label, to]) => (
                        <NavLink
                          key={label}
                          to={to}
                          onClick={close}
                          className={({ isActive }) => linkCls(isActive)}
                        >
                          <SideIcon n={ic} /> {label}
                        </NavLink>
                      ))}
                    </div>
                  )}

                  <NavLink
                    to="/my-account/favorites"
                    onClick={close}
                    className={({ isActive }) => linkCls(isActive)}
                  >
                    <SideIcon n="heart" /> My Favorites
                  </NavLink>
                  <NavLink
                    to="/my-account/referrals"
                    onClick={close}
                    className={({ isActive }) => linkCls(isActive)}
                  >
                    <SideIcon n="share" /> Referral Program
                  </NavLink>

                  <button
                    type="button"
                    onClick={() => setMagOpen(!magOpen)}
                    className={`${linkCls(pathname.startsWith("/my-account/magazine"))} w-full justify-between bg-transparent border-0 cursor-pointer font-sans`}
                  >
                    <span className="flex items-center gap-[0.9rem]">
                      <SideIcon n="book" /> Magazine
                    </span>
                    <span
                      className={`flex text-[#6b7280] transition-transform ${magOpen ? "rotate-180" : ""}`}
                    >
                      <SideIcon n={magOpen ? "down" : "next"} />
                    </span>
                  </button>
                  {magOpen && (
                    <div className="pl-[1.4rem]">
                      {MAG_ITEMS.map(([ic, label, to]) => (
                        <NavLink
                          key={label}
                          to={to}
                          onClick={close}
                          className={({ isActive }) => linkCls(isActive)}
                        >
                          <SideIcon n={ic} /> {label}
                        </NavLink>
                      ))}
                    </div>
                  )}

                  <NavLink
                    to="/my-account/support-tickets"
                    onClick={close}
                    className={({ isActive }) => linkCls(isActive)}
                  >
                    <SideIcon n="help" /> Help &amp; Support
                  </NavLink>
                </>
              ) : (
                <div className="mt-[1.6rem] pt-[1.2rem] border-t border-[#eef1f4] flex flex-col gap-[0.8rem]">
                  <Link
                    to="/login"
                    onClick={close}
                    className="w-full py-[0.8rem] text-center rounded-[0.7rem] bg-brand text-white font-semibold text-[1.05rem]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/sign-up"
                    onClick={close}
                    className="w-full py-[0.8rem] text-center rounded-[0.7rem] border border-[#b7e4d3] text-brand font-semibold text-[1.05rem]"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {user && (
              <div className="border-t border-[#eef1f4] p-[1rem_1.2rem]">
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    close();
                    go("/");
                  }}
                  className="flex items-center gap-[0.9rem] py-[0.7rem] px-[1rem] w-full bg-transparent border-0 text-[#e53935] text-[1.05rem] font-semibold cursor-pointer font-sans rounded-[0.7rem] hover:bg-[#fef2f2]"
                >
                  <SideIcon n="logout" /> Sign Out
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
