import { Suspense } from "react";
import LoginDemo from "@/components/LoginDemo";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-12 px-4 sm:px-6 lg:px-8 text-slate-800 dark:text-slate-100">
      <Suspense fallback={<div className="text-center py-20 text-slate-500">Loading component...</div>}>
        <LoginDemo />
      </Suspense>
    </main>
  );
}
