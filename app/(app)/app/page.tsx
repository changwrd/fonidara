import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { getExposureSummary, getUpcomingEvents } from "@/lib/data";

export default async function DashboardPage() {
  const [exposure, events] = await Promise.all([
    getExposureSummary(),
    getUpcomingEvents(),
  ]);

  // Do not compute Date.now() on the server; pass a relative duration only
  const nextEventInMs = 2 * 3_600_000 + 14 * 60_000;

  return (
    <DashboardClient
      exposure={exposure}
      events={events}
      nextEventInMs={nextEventInMs}
    />
  );
}
