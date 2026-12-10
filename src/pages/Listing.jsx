import { useState } from "react";
import { useLocation } from "react-router-dom";
import Fields from "../components/Fields";
import Icon from "../components/Icon";
import { Container } from "../components/ui";

function getPageNumbers(current, total) {
  if (total <= 7) {
    const nums = [];
    for (let i = 1; i <= total; i++) nums.push(i);
    return nums;
  }
  if (current <= 3) return [1, 2, 3, "…", total];
  if (current >= total - 2) return [1, "…", total - 2, total - 1, total];
  return [1, "…", current - 1, current, current + 1, "…", total];
}

function ListingCard({ d }) {
  return (
    <div className="relative bg-white rounded-[1.1rem] sm:rounded-[1.4rem] overflow-hidden shadow-[0_0.3rem_1.3rem_rgba(0,0,0,0.06)] flex flex-row sm:flex-col gap-[1rem] sm:gap-0 p-[1rem] sm:p-0 border border-[#eff2f5] items-stretch">
      <div
        className="w-[8.5rem] h-[8.5rem] rounded-[0.8rem] sm:w-full sm:h-[22rem] sm:rounded-none shrink-0 grid place-items-center text-center p-[0.6rem] sm:p-[2rem] font-semibold text-[0.85rem] sm:text-[1.4rem] tracking-[0.04em] overflow-hidden"
        style={{ background: d.bg, color: d.col }}
        dangerouslySetInnerHTML={{ __html: d.lab }}
      />
      <span className="hidden sm:grid absolute top-[1.1rem] right-[1.1rem] w-[3rem] h-[3rem] rounded-full bg-black/35 place-items-center text-white cursor-pointer">
        <Icon n="heart" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" />
      </span>
      <div className="sm:p-[1.5rem] flex-1 min-w-0 flex flex-col">
        <div className="flex items-start justify-between gap-[0.6rem] mb-[0.35rem] sm:mb-[0.7rem]">
          <h3 className="m-0 text-[1.12rem] sm:text-[1.32rem] font-bold leading-[1.3] text-[#111827] line-clamp-2 sm:min-h-[3.4rem]">
            {d.n}
          </h3>
          <span className="sm:hidden w-[2.4rem] h-[2.4rem] rounded-full border border-[#e5e7eb] text-[#6b7280] grid place-items-center shrink-0">
            <Icon n="heart" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" />
          </span>
        </div>
        <div className="flex items-center gap-[0.4rem] text-[#6b7280] text-[0.88rem] sm:text-[0.98rem] mb-[0.65rem] sm:mb-[1.1rem] truncate">
          <Icon n="pin" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0" />
          <span className="truncate">{d.loc}</span>
        </div>
        <div className="flex flex-wrap gap-[0.4rem] sm:gap-[0.55rem] mb-[0.9rem] sm:mb-[1.5rem]">
          {d.tg.map((t) => (
            <span
              className="bg-[#f3f5f8] text-[#4b5563] text-[0.78rem] sm:text-[0.86rem] font-semibold px-[0.6rem] sm:px-[0.8rem] py-[0.25rem] sm:py-[0.35rem] rounded-[0.45rem] sm:rounded-[0.55rem]"
              key={t}
            >
              {t}
            </span>
          ))}
          {d.more > 0 && (
            <span className="bg-[#e6f8f2] sm:bg-[#eef4ff] text-brand sm:text-[#3b82f6] text-[0.78rem] sm:text-[0.86rem] font-semibold px-[0.6rem] sm:px-[0.8rem] py-[0.25rem] sm:py-[0.35rem] rounded-[0.45rem] sm:rounded-[0.55rem]">
              +{d.more} more
            </span>
          )}
        </div>
        <div className="mt-auto sm:pt-[1.2rem] sm:border-t sm:border-[#f1f5f9] flex items-center justify-between gap-[0.6rem]">
          <a
            className="inline-flex items-center gap-[0.45rem] font-semibold text-[0.92rem] sm:text-[1.02rem] bg-brand sm:bg-transparent text-white sm:text-[#111827] px-[1.1rem] py-[0.55rem] sm:p-0 rounded-[0.55rem] sm:hover:text-brand"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            <Icon n="send" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" />{" "}
            Inquiry Now
          </a>
          <a
            className="w-[2.5rem] h-[2.5rem] sm:w-[2.7rem] sm:h-[2.7rem] rounded-[0.55rem] sm:rounded-full bg-[#0b1630] sm:bg-[#e6f8f2] text-white sm:text-brand grid place-items-center font-bold text-[1.1rem] sm:text-[1.2rem]"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            ↗
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Listing({ data, cats }) {
  const location = useLocation();
  const initialFilters = location.state || { state: "", city: "", cat: "" };
  const [vals, setVals] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);

  const apply = () => {
    setApplied(vals);
    setPage(1);
  };

  const stateFilter = (applied.state || "").trim().toLowerCase();
  const cityFilter = (applied.city || "").trim().toLowerCase();
  const catFilter = (applied.cat || "").trim().toLowerCase();
  const searchFilter = (applied.q || "").trim().toLowerCase();

  const list = data.filter((d) => {
    if (stateFilter && !d.st.toLowerCase().includes(stateFilter)) return false;
    if (cityFilter && !d.city.toLowerCase().includes(cityFilter)) return false;
    if (catFilter && !d.cs.some((x) => x.toLowerCase().includes(catFilter)))
      return false;
    if (
      searchFilter &&
      !d.n.toLowerCase().includes(searchFilter) &&
      !d.loc.toLowerCase().includes(searchFilter) &&
      !d.cs.some((x) => x.toLowerCase().includes(searchFilter))
    )
      return false;
    return true;
  });

  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * perPage;
  const shown = list.slice(startIndex, startIndex + perPage);

  const go = (nextPage) => {
    setPage(nextPage);
    window.scrollTo(0, 0);
  };

  return (
    <main className="bg-[#f8fafc] pt-[1.8rem] md:pt-[2.5rem] pb-[5rem] min-h-[75vh]">
      <Container variant="wide">
        <div
          className="bg-white rounded-[1.2rem] shadow-[0_0.3rem_1.4rem_rgba(0,0,0,0.06)] p-[0.45rem] md:p-[0.55rem] grid grid-cols-[1fr_1fr_1fr_auto] items-stretch min-h-[3.8rem] md:min-h-[4.6rem] mb-[1.4rem] md:mb-[1.6rem]"
          onKeyDown={(e) => e.key === "Enter" && apply()}
        >
          <Fields vals={vals} set={setVals} cats={cats} className="min-h-[3rem] md:min-h-[3.5rem]" />
          <button
            aria-label="Search"
            onClick={apply}
            className="bg-brand md:bg-g border-0 rounded-[0.7rem] md:rounded-[0.8rem] w-[3.4rem] md:w-[5.2rem] h-[3.1rem] md:h-[3.5rem] text-white grid place-items-center cursor-pointer ml-[0.4rem] md:ml-[0.8rem] my-auto"
          >
            <Icon
              n="search"
              width="20"
              height="20"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </button>
        </div>

        <p className="text-[#111827] sm:text-[#4b5563] font-bold sm:font-semibold text-[1.05rem] sm:text-[1.02rem] mb-[1.2rem] sm:mb-[1.4rem]">
          {total} {total === 1 ? "Result" : "Results"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.1rem] sm:gap-[1.8rem]">
          {shown.length ? (
            shown.map((d) => <ListingCard key={d.n} d={d} />)
          ) : (
            <p className="text-[#4b5563] font-semibold text-[1.02rem]">
              No results found
            </p>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-[0.6rem] border-t border-[#eceff2] mt-[2.3rem] pt-[1.2rem]">
          <label className="text-[0.7rem] font-bold tracking-[0.1em] text-[#98a2b3] mr-[0.2rem]">
            SHOW
          </label>
          <select
            className="h-[2.75rem] w-[4.6rem] border border-[#e5e8ec] rounded-[0.65rem] bg-white font-bold text-[1.05rem] font-sans px-[0.9rem] text-[#1d2433] cursor-pointer"
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            {[12, 24, 48].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <span className="font-bold text-[#6b7280] text-[0.9rem] ml-[0.3rem]">
            Showing {total ? startIndex + 1 : 0}-{startIndex + shown.length} of{" "}
            {total}
          </span>
          <div className="ml-auto flex gap-[0.6rem]">
            <button
              disabled={currentPage === 1}
              onClick={() => go(currentPage - 1)}
              className="min-w-[2.75rem] h-[2.75rem] border border-[#e5e8ec] bg-white rounded-[0.65rem] font-bold text-[1.05rem] text-[#2b3340] cursor-pointer px-[0.7rem] grid place-items-center disabled:opacity-50 disabled:cursor-default"
            >
              <Icon
                n="prev"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </button>
            {getPageNumbers(currentPage, totalPages).map((x, i) =>
              x === "…" ? (
                <button
                  key={i}
                  disabled
                  className="min-w-[2.75rem] h-[2.75rem] border border-[#e5e8ec] bg-white rounded-[0.65rem] font-bold text-[1.05rem] text-[#2b3340] px-[0.7rem] grid place-items-center opacity-50 cursor-default"
                >
                  ...
                </button>
              ) : (
                <button
                  key={i}
                  onClick={() => go(x)}
                  className={`min-w-[2.75rem] h-[2.75rem] border rounded-[0.65rem] font-bold text-[1.05rem] cursor-pointer px-[0.7rem] grid place-items-center ${
                    x === currentPage
                      ? "bg-[#4f86ee] border-[#4f86ee] text-white"
                      : "border-[#e5e8ec] bg-white text-[#2b3340]"
                  }`}
                >
                  {x}
                </button>
              ),
            )}
            <button
              disabled={currentPage === totalPages}
              onClick={() => go(currentPage + 1)}
              className="min-w-[2.75rem] h-[2.75rem] border border-[#e5e8ec] bg-white rounded-[0.65rem] font-bold text-[1.05rem] text-[#2b3340] cursor-pointer px-[0.7rem] grid place-items-center disabled:opacity-50 disabled:cursor-default"
            >
              <Icon
                n="next"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </button>
          </div>
        </div>
      </Container>
    </main>
  );
}
