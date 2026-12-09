import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import { Button, EmptyState } from "../components/ui";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <EmptyState
        icon={
          <Icon
            n="building"
            width="28"
            height="28"
            fill="none"
            stroke="#229b75"
            strokeWidth="1.8"
          />
        }
        title="No Active Vendor Listing Found"
        description="Create and publish your business profile on Top Interiors India to start tracking real-time impressions, page visits, customer phone calls, WhatsApp leads, and reviews."
        action={
          <Button to="/my-account/manage-listing" size="lg">
            Create Listing Profile <span>&rsaquo;</span>
          </Button>
        }
      />
    </DashboardLayout>
  );
}
