import DashboardLayout from "../components/DashboardLayout";
import Icon from "../components/Icon";
import { Button, EmptyState } from "../components/ui";

export default function MagazineSubscription() {
  return (
    <DashboardLayout>
      <h2 className="text-[1.55rem] m-0 mb-[0.25rem] font-bold">
        Your Subscription
      </h2>
      <p className="m-0 mb-[2rem] text-[#6b7280] text-[0.98rem]">
        View and manage your active TII Magazine subscription
      </p>

      <EmptyState
        className="!max-w-none !my-0"
        icon={
          <Icon
            n="book"
            width="26"
            height="26"
            fill="none"
            stroke="#229b75"
            strokeWidth="1.8"
          />
        }
        title="No Active Subscription"
        description="Subscribe to TII Magazine to receive print editions and stay updated with interior & architecture trends."
        action={
          <Button to="/my-account/magazine/subscribe" size="lg">
            Subscribe Now
          </Button>
        }
      />
    </DashboardLayout>
  );
}
