import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import {
  Banner,
  Box,
  Button,
  EmptyState,
  SearchInput,
  Tabs,
} from "../components/ui";

const TABS = [
  { id: "open", label: "Open Quotations (0)" },
  { id: "applied", label: "My Applied Quotations" },
];

const APPLIED_FILTERS = ["All Applied", "Winner", "Open", "Action Pending"];

export default function Tenders() {
  const [tab, setTab] = useState("open");
  const [filter, setFilter] = useState("All Applied");
  const [query, setQuery] = useState("");

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center flex-wrap gap-[1rem] pb-[1.4rem] border-b border-[#eef1f4] mb-[2rem]">
        <div className="flex items-center gap-[0.8rem]">
          <span className="w-[3.4rem] h-[3.4rem] rounded-[0.8rem] bg-[#e6f8f2] grid place-items-center">
            <Icon
              n="hammer"
              width="19"
              height="19"
              fill="none"
              stroke="#229b75"
              strokeWidth="1.9"
            />
          </span>
          <h2 className="m-0 text-[1.45rem] font-bold">
            Open Inquiries / Quotations
          </h2>
        </div>

        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {tab === "open" ? (
        <>
          <Banner
            variant="warn"
            title="Create Listing to Receive Open Inquiries / Quotations"
            className="mb-[1.8rem]"
          >
            <p className="m-0 mb-[0.5rem]">
              You have not created a business listing yet. Create your listing
              with your business category and primary city to receive and submit
              proposals for verified customer Open Inquiries &amp; Quotations.
            </p>
            <Link
              to="/my-account/manage-listing"
              className="text-brand font-bold"
            >
              Create Business Listing &rarr;
            </Link>
          </Banner>

          <Box
            variant="bar"
            className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_0.8fr] gap-[1rem] items-center mb-[2rem]"
          >
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by specs, category, or RFQ #..."
            />
            <div className="flex items-center border border-[#e2e8f0] rounded-[0.7rem] h-[3.2rem] overflow-hidden bg-white">
              <select
                defaultValue="Above"
                className="border-0 border-r border-[#e2e8f0] bg-white h-full px-[0.7rem] font-semibold text-[0.95rem] font-sans outline-none"
              >
                <option value="Above">Above &ge;</option>
                <option value="Below">Below &le;</option>
              </select>
              <input
                placeholder="₹ Amount..."
                className="border-0 outline-none px-[0.8rem] w-full font-medium text-[0.95rem] font-sans"
              />
            </div>
            <select
              className="h-[3.2rem] border border-[#e2e8f0] rounded-[0.7rem] px-[0.9rem] font-medium text-[0.95rem] font-sans bg-white outline-none"
              defaultValue="All Dates"
            >
              <option>All Dates</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </Box>

          <EmptyState
            iconBg="muted"
            icon={
              <Icon
                n="hammer"
                width="26"
                height="26"
                fill="none"
                stroke="#9ca3af"
                strokeWidth="1.8"
              />
            }
            title="Create Listing to Receive Open Inquiries / Quotations"
            description="You need a business listing to view and apply for customer quotation requests. Create your listing today to start receiving Open Inquiries / Quotations."
            action={
              <Button to="/my-account/manage-listing" size="lg">
                Create Business Listing &rarr;
              </Button>
            }
          />
        </>
      ) : (
        <>
          <Tabs
            variant="pills"
            tabs={APPLIED_FILTERS}
            active={filter}
            onChange={setFilter}
            className="mb-[2rem]"
          />

          <EmptyState
            iconBg="muted"
            icon={
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9ca3af"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            }
            title="No Applied Tenders"
            description="You haven't submitted proposals for any tenders yet. Explore the Open Tenders board and quote on verified client requirements."
            action={
              <Button size="lg" onClick={() => setTab("open")}>
                Browse Open Tenders
              </Button>
            }
          />
        </>
      )}
    </DashboardLayout>
  );
}
