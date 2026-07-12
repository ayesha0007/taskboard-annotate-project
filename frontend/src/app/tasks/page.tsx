"use client";

import { Board } from "@/components/tasks/Board";
import { DateSelector } from "@/components/tasks/DateSelector";
import { AuthGuard } from "@/components/ui/AuthGuard";
import { Navbar } from "@/components/ui/Navbar";

export default function TasksPage() {
  return (
    <AuthGuard>
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display font-bold text-xl text-white">Task Board</h1>
          <DateSelector />
        </div>
        <Board />
      </main>
    </AuthGuard>
  );
}
