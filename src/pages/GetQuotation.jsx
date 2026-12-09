import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import {
  Badge,
  Box,
  Button,
  EmptyState,
  FormField,
  InputControl,
  SearchInput,
  SelectControl,
  Tabs,
  TextareaControl,
  UploadBox,
} from "../components/ui";
import { CATS, STATES } from "../data";

const TABS = [
  { id: "request", label: "Request quotes" },
  { id: "active", label: "Active quotes" },
  { id: "history", label: "History" },
];

const HIST_FILTERS = ["All History", "Action Pending", "Winner", "Cancelled"];

export default function GetQuotation() {
  const [tab, setTab] = useState("request");
  const [budget, setBudget] = useState("");
  const [histFilter, setHistFilter] = useState("All History");
  const [query, setQuery] = useState("");
  const [published, setPublished] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setPublished(true);
    setTimeout(() => setPublished(false), 2000);
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center flex-wrap gap-[1rem] pb-[1.4rem] border-b border-[#eef1f4] mb-[2rem]">
        <div className="flex items-center gap-[0.8rem]">
          <span className="w-[3.4rem] h-[3.4rem] rounded-[0.8rem] bg-[#e6f8f2] grid place-items-center">
            <Icon
              n="doc"
              width="19"
              height="19"
              fill="none"
              stroke="#229b75"
              strokeWidth="1.9"
            />
          </span>
          <h2 className="m-0 text-[1.45rem] font-bold">Get Quotation</h2>
          <Badge variant="mint">RFQ</Badge>
        </div>

        <Tabs tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {tab === "request" && (
        <Box variant="panel" className="p-[2.2rem]">
          <form onSubmit={submit}>
            <FormField
              label="Business Category"
              required
              extra={
                <a
                  href="#"
                  className="text-brand font-semibold text-[0.95rem]"
                  onClick={(e) => e.preventDefault()}
                >
                  Request New Category
                </a>
              }
            >
              <SelectControl defaultValue="">
                <option value="" disabled>
                  Select Category
                </option>
                {CATS.map(([, n]) => (
                  <option key={n}>{n}</option>
                ))}
              </SelectControl>
            </FormField>

            <FormField label="Detailed Scope of Work & Specifications" required>
              <TextareaControl
                rows="4"
                placeholder="Describe material brands preferred, square footage, design style, specific requirements, and any deadlines..."
              />
            </FormField>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.4rem]">
              <FormField label="City" required>
                <InputControl placeholder="Type city (e.g. Surat, Mumbai, Bengaluru...)" />
              </FormField>
              <FormField label="State" hint="(Auto-filled from City)">
                <SelectControl defaultValue="">
                  <option value="">Select State (Optional)</option>
                  {STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </SelectControl>
              </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-[1.4rem]">
              <FormField label="Delivery Address" required>
                <InputControl placeholder="e.g. Prestige Lakeside Habitat, Varthur Road" />
              </FormField>
              <FormField label="Pincode" hint="(Optional, 6 digits)">
                <InputControl placeholder="e.g. 560087" maxLength={6} />
              </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-[1.4rem]">
              <FormField label="Estimated Budget" required>
                <InputControl
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="₹  e.g. 5,00,000"
                />
                <div className="flex gap-[0.5rem] mt-[0.6rem]">
                  {["50,000", "1,00,000", "2,50,000"].map((amt) => (
                    <Button
                      key={amt}
                      variant="chip"
                      size="xs"
                      onClick={() => setBudget("₹ " + amt)}
                    >
                      ₹{amt}
                    </Button>
                  ))}
                </div>
              </FormField>
              <FormField label="Vendor Apply Till" required>
                <InputControl type="date" />
              </FormField>
              <FormField label="Delivery / Completion Date" required>
                <InputControl type="date" />
              </FormField>
            </div>

            <FormField
              label="Drawings, Photos & BOQ Files"
              hint="(Max 3 files, 5MB each)"
              extra={
                <span className="text-[0.92rem] text-[#6b7280]">
                  0 / 3 files
                </span>
              }
            >
              <UploadBox
                horizontal
                multiple
                title={
                  <>
                    <span className="text-brand">Click to browse</span> or drag
                    and drop files here
                  </>
                }
                subtitle="PDF, JPG, PNG (up to 3 files, 5MB each)"
              />
            </FormField>

            <div className="flex items-center gap-[1rem] mt-[1.4rem]">
              <Button type="submit" size="lg">
                Publish
              </Button>
              <Button
                variant="soft"
                size="lg"
                onClick={() => setTab("active")}
              >
                Cancel
              </Button>
              {published && (
                <span className="text-brand font-semibold text-[1rem]">
                  Quotation request published
                </span>
              )}
            </div>
          </form>
        </Box>
      )}

      {tab === "active" && (
        <>
          <Box variant="bar" className="mb-[2rem]">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search requirement, city, ref..."
            />
          </Box>

          <EmptyState
            icon={
              <Icon
                n="doc"
                width="28"
                height="28"
                fill="none"
                stroke="#229b75"
                strokeWidth="1.8"
              />
            }
            title="No Active Quotation Requests"
            description="You don't have any active quote requests right now. Create a new request to get competitive quotes from verified interior vendors and contractors."
            action={
              <Button size="lg" onClick={() => setTab("request")}>
                Request quotes <span>&rsaquo;</span>
              </Button>
            }
          />
        </>
      )}

      {tab === "history" && (
        <>
          <Box
            variant="bar"
            className="flex justify-between items-center flex-wrap gap-[1rem] mb-[2rem]"
          >
            <Tabs
              variant="pills"
              tabs={HIST_FILTERS}
              active={histFilter}
              onChange={setHistFilter}
            />
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search requirement, city, ref..."
              className="w-full md:w-[22rem]"
            />
          </Box>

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
                <path d="M12 7v5l3 2" />
              </svg>
            }
            title="No History Records Found"
            description="No past, closed or awarded quotation requirements found matching your selected filter."
          />
        </>
      )}
    </DashboardLayout>
  );
}
