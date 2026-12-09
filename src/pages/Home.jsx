import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Fields from "../components/Fields";
import Icon from "../components/Icon";
import { Container } from "../components/ui";
import { CATS, LOCS, TESTIMONIALS, TRENDING, POP, TOP_CITIES } from "../data";

const Row = ({ items, rev }) => (
  <div className="overflow-hidden mx-0 md:mx-[-3.3rem] mb-[1.7rem] py-[0.4rem] group">
    <div
      className={`flex w-max group-hover:[animation-play-state:paused] ${
        rev ? "animate-[mqR_28s_linear_infinite]" : "animate-[mqL_28s_linear_infinite]"
      }`}
    >
      {[...items, ...items].map(([i, n], k) => (
        <div
          className="w-[13.2rem] h-[11.1rem] border border-line rounded-[1.2rem] flex flex-col items-center justify-center gap-[1rem] text-center p-[0.8rem] text-[0.95rem] font-semibold bg-white mr-[1.7rem] shrink-0"
          key={k}
        >
          <span className="bg-card w-[4.5rem] h-[4.5rem] rounded-[1rem] grid place-items-center text-[2.2rem]">
            {i}
          </span>
          <b className="font-semibold">{n}</b>
        </div>
      ))}
    </div>
  </div>
);

const Links = ({ title, items }) => (
  <div className="pb-[3.4rem] last:pb-0">
    <h3 className="text-[1.15rem] m-0 mb-[1.4rem] font-bold">{title}</h3>
    <div className="flex flex-wrap gap-y-[1.4rem] text-mut text-[1rem]">
      {items.map((t) => (
        <a
          key={t}
          href="#"
          onClick={(e) => e.preventDefault()}
          className="px-[0.75rem] first:pl-0 border-r border-[#d9dfe3] leading-[1.1] hover:text-g"
        >
          {t}
        </a>
      ))}
    </div>
  </div>
);

export default function Home() {
  const [vals, setVals] = useState({ state: "", city: "", cat: "" }),
    go = useNavigate();
  return (
    <main>
      <div
        className="h-[34rem] md:h-[47.5rem] relative grid place-items-center text-white text-center after:content-[''] after:absolute after:left-[48%] after:right-[6%] after:bottom-0 after:h-[34%] after:bg-[#8a8b88] after:rounded-t-[2rem] after:opacity-55"
        style={{
          background:
            "linear-gradient(rgba(10,15,25,.4),rgba(10,15,25,.4)),radial-gradient(circle at 62% 38%,#e4eaea 0 5rem,transparent 5.1rem),linear-gradient(180deg,#aab5b7 0,#8f9a9a 60%,#7a7466 60%,#8b8478 100%)",
        }}
      >
        <div className="relative z-[1] w-full">
          <h1 className="text-[2.4rem] md:text-[2.7rem] mt-[5rem] mb-[2rem] font-semibold relative z-[1]">
            Find Verified Vendor
          </h1>
          <div className="relative z-[1] bg-white rounded-[1.1rem] pr-[0.4rem] flex items-stretch w-[54.2rem] max-w-[92vw] h-[4.2rem] mx-auto">
            <Fields vals={vals} set={setVals} cats={POP} />
            <button
              aria-label="Search"
              onClick={() => go("/vendors", { state: vals })}
              className="bg-g border-0 rounded-[0.7rem] w-[4rem] md:w-[5.2rem] h-[3.3rem] text-white cursor-pointer my-auto ml-[0.4rem] md:ml-[1rem] grid place-items-center"
            >
              <Icon
                n="search"
                width="26"
                height="26"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </button>
          </div>
        </div>
      </div>

      <section className="pt-[4.5rem]">
        <Container>
          <p className="text-g text-[1rem] m-0 mb-[0.1rem] leading-[1.4]">
            Location
          </p>
          <h2 className="text-[2.5rem] m-0 mb-[3rem] font-semibold leading-[1.1]">
            Explore Popular Location
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[1.5rem] md:gap-[1.8rem]">
            {LOCS.map(([n, a, b]) => (
              <Link
                key={n}
                to="/vendors"
                className="h-[20rem] md:h-[26.3rem] rounded-[1.2rem] relative overflow-hidden shadow-[0_0.4rem_1.2rem_rgba(0,0,0,0.14)] flex items-end justify-center text-white font-semibold text-[1.1rem] pb-[1.1rem] before:content-[''] before:absolute before:left-[18%] before:right-[18%] before:bottom-[30%] before:h-[38%] before:bg-[rgba(60,50,45,0.55)] before:rounded-[3rem_3rem_0.2rem_0.2rem]"
                style={{
                  background: `linear-gradient(180deg,${a} 0,#dfe9f3 55%,${b} 100%)`,
                }}
              >
                <span className="relative">{n}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-[9rem]">
        <Container>
          <p className="text-g text-[1rem] m-0 mb-[0.1rem] leading-[1.4]">
            Categories
          </p>
          <h2 className="text-[2.5rem] m-0 mb-[3rem] font-semibold leading-[1.1]">
            Construction &amp; Execution
          </h2>
          <Row items={CATS.slice(0, 6)} />
          <Row items={CATS.slice(6)} rev />
        </Container>
      </section>

      <section className="pt-[9rem]">
        <Container>
          <p className="text-g text-[1rem] m-0 mb-[0.1rem] leading-[1.4]">
            Feedback
          </p>
          <h2 className="text-[2.5rem] m-0 mb-[3rem] font-semibold leading-[1.1]">
            Testimonials
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[1.5rem] md:gap-[2.25rem]">
            {TESTIMONIALS.map(([n, h, t]) => (
              <div
                className="bg-card rounded-[1.4rem] shadow-[0_0.2rem_1rem_rgba(0,0,0,0.06)] overflow-hidden min-h-[18rem]"
                key={n}
              >
                <div className="pt-[2.4rem] px-[2.3rem] pb-[1.2rem] border-b border-line">
                  <h4 className="m-0 mb-[0.5rem] text-[1.25rem]">{n}</h4>
                  <div className="text-[#f5b50a] tracking-[0.25rem] text-[1rem]">
                    ★★★★★
                  </div>
                  <small className="block text-g text-[1rem] font-semibold mt-[0.1rem]">
                    {h}
                  </small>
                </div>
                <p className="px-[2.3rem] pb-[2rem] mt-[1.5rem] text-mut leading-[1.6] text-[1.05rem]">
                  {t}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="pt-[9.5rem] pb-[4.4rem]">
        <Links title="Trending Searches" items={TRENDING} />
        <Links title="Popular Categories" items={POP} />
        <Links title="Popular Cities" items={TOP_CITIES} />
      </Container>
    </main>
  );
}
