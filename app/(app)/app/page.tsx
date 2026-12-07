import { Suspense } from "react";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { getUpcomingEvents } from "@/lib/server-data";

// This is a separate component that fetches the data.
// It gets wrapped in Suspense below.
async function DashboardData() {
  const events = await getUpcomingEvents();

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

// This is the page itself. It renders instantly and streams in the data.
export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-5 animate-pulse">
          <div className="h-[200px] bg-surface-2 rounded-lg border border-border-hair" />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="h-[400px] bg-surface-2 rounded-lg border border-border-hair xl:col-span-2" />
            <div className="h-[400px] bg-surface-2 rounded-lg border border-border-hair" />
          </div>
        </div>
      }
    >
      <DashboardData />
    </Suspense>
  );
}
