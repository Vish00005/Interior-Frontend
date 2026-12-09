import logo from "../assets/logo.png";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="bg-foot text-white pt-[3.3rem]">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[1.5rem] md:gap-0">
          <div>
            <img
              className="w-[13.7rem] h-auto block"
              src={logo}
              alt="Top Interiors India"
            />
            <p className="text-[1rem] leading-[1.6] my-[1rem] max-w-[19rem]">
              India’s fastest growing interior-architect industry – Where
              architect directly connect with vendors in one single click
            </p>
            <div className="flex gap-[1.6rem] text-[1.1rem] mt-[1.2rem]">
              <span>◎</span>
              <span>f</span>
              <span>in</span>
              <span>▶</span>
              <span>𝕏</span>
            </div>
          </div>
          <div>
            <h4 className="text-[1.3rem] m-0 mb-[1.9rem] font-semibold leading-[1.2]">
              Trending Searches
            </h4>
            <ul className="p-0 m-0 list-none">
              {[
                "Furniture",
                "Lighting",
                "Door & Frame",
                "Plywood Supplier",
                "Home Automation",
              ].map((t) => (
                <li key={t} className="mb-[1.3rem] text-[1rem]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[1.3rem] m-0 mb-[1.9rem] font-semibold leading-[1.2]">
              Quick Links
            </h4>
            <ul className="p-0 m-0 list-none">
              {[
                "About Us",
                "Blogs",
                "Ranking algorithm",
                "Privacy Policy",
                "Terms & Conditions",
                "Refund & Cancellation Policy",
              ].map((t) => (
                <li key={t} className="mb-[1.3rem] text-[1rem]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[1.3rem] m-0 mb-[1.9rem] font-semibold leading-[1.2]">
              Newsletter
            </h4>
            <p className="text-[1.05rem] max-w-[18rem] m-0 mb-[1rem] leading-[1.6]">
              Want to stay up to date with TII? Please Subscribe
            </p>
            <div className="flex bg-white rounded-[0.5rem] overflow-hidden max-w-[18.5rem]">
              <input
                className="flex-1 border-0 p-[0.9rem] text-[1rem] font-sans min-w-0 outline-none text-ink"
                placeholder="Enter your email"
              />
              <button className="bg-[#5bb98f] text-white border-0 px-[1rem] font-semibold text-[1rem] font-sans cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-[#1d2540] mt-[3rem] text-center py-[1.7rem] text-[#c8cfdc] text-[1rem]">
          © Top Interiors India 2026 | All Right Reserved
        </div>
      </Container>
    </footer>
  );
}
