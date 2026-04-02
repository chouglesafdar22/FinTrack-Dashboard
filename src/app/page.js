"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import SummaryCards from "@/components/SummaryCards";
import TransactionTable from "@/components/TransactionTable";
import Insights from "@/components/Insights";


const BalanceTrendChart = dynamic(
  () => import("@/components/charts/BalanceTrendChart"),
  { ssr: false }
);

const ExpenseCategoryChart = dynamic(
  () => import("@/components/charts/ExpenseCategoryChart"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <main className="min-h-full bg-slate-50 px-4 py-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <Navbar />
          <SummaryCards />
          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <BalanceTrendChart />
            <ExpenseCategoryChart />
          </section>
          <Insights />
          <TransactionTable />
        </div>
      </main>
    </>
  );
};
