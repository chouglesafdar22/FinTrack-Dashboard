"use client";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Tooltip,
    Cell,
    Legend,
} from "recharts";
import { useFinance } from "@/context/FinanceContext";

const COLORS = ["#4f46e5", "#16a34a", "#dc2626", "#f59e0b", "#0f766e"];

export default function ExpenseCategoryChart() {
    const { transactions } = useFinance();

    const expenseTransactions = transactions.filter(
        (item) => item.type === "expense"
    );

    const grouped = expenseTransactions.reduce((acc, item) => {
        const existing = acc.find((entry) => entry.name === item.category);

        if (existing) {
            existing.value += item.amount;
        } else {
            acc.push({ name: item.category, value: item.amount });
        }

        return acc;
    }, []);

    return (
        <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Expense Breakdown
            </h2>

            <div className="h-75 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={grouped}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={90}
                            label
                        >
                            {grouped.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}