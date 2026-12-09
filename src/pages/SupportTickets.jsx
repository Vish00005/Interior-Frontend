import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import {
  Badge,
  Box,
  Button,
  EmptyState,
  FormField,
  InputControl,
  TextareaControl,
} from "../components/ui";

export default function SupportTickets() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setShowForm(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-start flex-wrap gap-[1rem] mb-[2rem]">
        <div>
          <h2 className="text-[1.55rem] m-0 mb-[0.25rem] font-bold">
            Raise Ticket
          </h2>
          <p className="m-0 text-[#6b7280] text-[0.98rem]">
            Submit operational, listing, profile, or membership queries to the
            admin.
          </p>
        </div>
        <Button size="sm" onClick={() => setShowForm(!showForm)}>
          + Raise Ticket
        </Button>
      </div>

      {showForm && (
        <Box variant="panel" className="p-[1.8rem] mb-[2rem]">
          <form onSubmit={submit}>
            <FormField label="Subject" required>
              <InputControl placeholder="Brief summary of your issue" required />
            </FormField>
            <FormField label="Description" required>
              <TextareaControl
                rows="3"
                placeholder="Describe your query in detail..."
                required
              />
            </FormField>
            <div className="flex gap-[0.8rem]">
              <Button type="submit" size="sm">
                Submit Ticket
              </Button>
              <Button
                variant="soft"
                size="sm"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Box>
      )}

      {submitted && (
        <p className="text-brand font-semibold text-[0.98rem] mb-[1.2rem]">
          Ticket submitted successfully.
        </p>
      )}

      <div className="flex items-center gap-[0.8rem] mb-[1.2rem]">
        <h3 className="m-0 text-[1.15rem] font-bold">
          Support Tickets History
        </h3>
        <Badge variant="neutral">0 filed</Badge>
      </div>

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
            <path d="M12 8v4M12 16h.01" />
          </svg>
        }
        title="No support tickets submitted yet."
        description="If you have any queries, feel free to submit them using the button above."
      />
    </DashboardLayout>
  );
}
