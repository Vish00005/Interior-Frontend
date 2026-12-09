import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Tabs } from "../components/ui";

const TABS = [
  { id: "received", label: "RECEIVED REVIEWS" },
  { id: "sent", label: "SENT REVIEWS" },
];

export default function Reviews() {
  const [tab, setTab] = useState("received");

  return (
    <DashboardLayout>
      <h2 className="text-[1.55rem] m-0 mb-[0.3rem] font-bold">
        Business Reviews
      </h2>
      <p className="m-0 mb-[1.8rem] text-[#6b7280] text-[0.98rem]">
        Manage feedback received on your listing and view reviews you have
        written.
      </p>

      <Tabs
        variant="caps"
        tabs={TABS}
        active={tab}
        onChange={setTab}
        className="mb-[3rem]"
      />

      <div className="text-center py-[5rem] px-[1rem] text-[#94a3b8] text-[1rem] font-semibold">
        {tab === "received"
          ? "You haven't received any reviews yet."
          : "You haven't written any reviews yet."}
      </div>
    </DashboardLayout>
  );
}
