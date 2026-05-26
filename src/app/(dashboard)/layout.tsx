import TopBar from "@/components/layout/top-bar";
import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="h-dvh md:w-[75%] max-w-7xl mx-auto flex flex-col gap-4 p-2">
        <TopBar />
        <main className="flex-1 rounded-[2rem] border shadow-xl py-4 px-2 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
