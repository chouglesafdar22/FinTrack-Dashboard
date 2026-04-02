"use client";

import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import Filters from "./Filters";
import EmptyState from "./EmptyState";
import AddTransactionModal from "./AddTransactionModal";

export default function TransactionTable() {
    const { filteredTransactions, role } = useFinance();
    const [open, setOpen] = useState(false);

    return (
        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">Transactions</h2>
                    <p className="text-sm text-slate-500">
                        View and manage financial activity
                    </p>
                </div>

                {role === "admin" && (
                    <button
                        onClick={() => setOpen(true)}
                        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
                    >
                        + Add Transaction
                    </button>
                )}
            </div>

            <Filters />

            {filteredTransactions.length === 0 ? (
                <EmptyState />
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full border-separate border-spacing-y-3">
                        <thead>
                            <tr className="text-left text-sm text-slate-500">
                                <th className="px-4">Title</th>
                                <th className="px-4">Category</th>
                                <th className="px-4">Type</th>
                                <th className="px-4">Date</th>
                                <th className="px-4">Amount</th>
                                {role === "admin" && <th className="px-4">Action</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTransactions.map((item) => (
                                <tr key={item.id} className="bg-slate-50 text-sm text-slate-700">
                                    <td className="px-4 py-3 font-medium">{item.title}</td>
                                    <td className="px-4 py-3">{item.category}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${item.type === "income"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">{item.date}</td>
                                    <td className="px-4 py-3 font-semibold">
                                        ₹ {new Intl.NumberFormat("en-IN").format(item.amount)}
                                    </td>

                                    {role === "admin" && (
                                        <td className="px-4 py-3">
                                            <button className="text-indigo-600 hover:underline cursor-pointer">
                                                Edit
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <AddTransactionModal isOpen={open} onClose={() => setOpen(false)} />
        </section>
    );
}