import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { getUpcomingEvents } from "@/lib/data";

export default async function DashboardPage() {
  const events = await getUpcomingEvents();

  // We pass an empty initial state. The client will fetch its own data based on the wallet.
  const initialExposure = {
    notional: 0,
    atRisk: 0,
    openHedges: 0,
    riskScore: 0,
    nextEventExposure: 0,
    positions: [],
  };

  const nextEventInMs = 2 * 3_600_000 + 14 * 60_000;

  return (
    <DashboardClient
      initialExposure={initialExposure}
      events={events}
      nextEventInMs={nextEventInMs}
    />
  );
}
