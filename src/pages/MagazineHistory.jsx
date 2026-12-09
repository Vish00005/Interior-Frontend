import DashboardLayout from "../components/DashboardLayout";
import { EmptyState } from "../components/ui";

export default function MagazineHistory() {
  return (
    <DashboardLayout>
      <h2 className="text-[1.55rem] m-0 mb-[0.25rem] font-bold">
        History of Payments
      </h2>
      <p className="m-0 mb-[2rem] text-[#6b7280] text-[0.98rem]">
        All your magazine subscription and order payments
      </p>

      <EmptyState
        className="!max-w-none !my-0"
        iconBg="muted"
        icon={
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="1.8"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
        }
        title="No payment history yet"
        description="Your magazine payments will appear here after purchase."
      />
    </DashboardLayout>
  );
}
