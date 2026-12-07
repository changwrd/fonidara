export const instant = false;
import { LeftRail } from "@/components/shell/LeftRail";
import { TopBar } from "@/components/shell/TopBar";
import { MobileTabBar } from "@/components/shell/MobileTabBar";
import "./globals.css";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-text-hi font-body">
      <div className="flex">
        <LeftRail className="hidden lg:flex fixed inset-y-0 left-0 z-nav" />
        <div className="flex-1 lg:pl-[var(--rail-w)]">
          <TopBar />
          <main className="px-5 md:px-7 pt-7 pb-13 max-w-[var(--content-max)] mx-auto">
            {children}
          </main>
        </div>
      </div>
      <MobileTabBar className="lg:hidden fixed bottom-0 inset-x-0 z-nav" />
    </div>
  );
}
