"use client";

import { useFinance } from "@/context/FinanceContext";

export default function Filters() {
    const {
        search,
        setSearch,
        filterType,
        setFilterType,
        sortBy,
        setSortBy,
    } = useFinance();

    return (
        <div className="mb-4 grid gap-3 md:grid-cols-3">
            <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
            />

            <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
            >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>

            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500 text-gray-700"
            >
                <option value="latest">Latest</option>
                <option value="oldest">Oldest</option>
                <option value="high">Amount: High to Low</option>
                <option value="low">Amount: Low to High</option>
            </select>
        </div>
    );
}