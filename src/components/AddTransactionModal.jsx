"use client";

import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";

export default function AddTransactionModal({ isOpen, onClose }) {
    const { transactions, setTransactions } = useFinance();

    const [form, setForm] = useState({
        title: "",
        amount: "",
        category: "",
        type: "expense",
        date: "",
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        const newTransaction = {
            id: Date.now(),
            ...form,
            amount: Number(form.amount),
        };

        setTransactions([newTransaction, ...transactions]);

        onClose();
        setForm({
            title: "",
            amount: "",
            category: "",
            type: "expense",
            date: "",
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
                <h2 className="mb-4 text-lg font-semibold text-gray-950">Add Transaction</h2>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        placeholder="Title"
                        required
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2 text-gray-700"
                    />

                    <input
                        type="number"
                        placeholder="Amount"
                        required
                        value={form.amount}
                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2 text-gray-700"
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        required
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2 text-gray-700"
                    />

                    <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2 text-gray-700"
                    >
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>

                    <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border px-3 py-2 text-gray-700"
                    />

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl px-4 py-2 text-sm text-gray-800 cursor-pointer hover:border transition-all duration-150 ease-linear"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm text-white cursor-pointer"
                        >
                            Add
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}