import type { ReactNode } from "react";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#070b13] text-white">
      {children}
    </main>
  );
}
