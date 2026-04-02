"use client";

import { useFinance } from "@/context/FinanceContext";

export default function Insights() {
    const { transactions } = useFinance();

    const expenseTransactions = transactions.filter(
        (item) => item.type === "expense"
    );

    // Biggest Expense
    const biggestExpense = expenseTransactions.reduce(
        (max, item) => (item.amount > max.amount ? item : max),
        expenseTransactions[0] || { title: "N/A", amount: 0 }
    );

    // Top Spending Category
    const categoryTotals = expenseTransactions.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + item.amount;
        return acc;
    }, {});

    const topCategory =
        Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || ["N/A", 0];

    const cards = [
        {
            title: "Top Spending Category",
            value: topCategory[0],
            subtitle: `₹ ${new Intl.NumberFormat("en-IN").format(topCategory[1])}`,
        },
        {
            title: "Biggest Expense",
            value: biggestExpense.title,
            subtitle: `₹ ${new Intl.NumberFormat("en-IN").format(biggestExpense.amount)}`,
        },
        {
            title: "Total Transactions",
            value: transactions.length,
            subtitle: "All recorded entries",
        },
    ];

    return (
        <section className="mt-8 grid gap-4 md:grid-cols-3">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                    <p className="text-sm font-medium text-slate-500">{card.title}</p>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">{card.value}</h3>
                    <p className="mt-2 text-sm text-slate-500">{card.subtitle}</p>
                </div>
            ))}
        </section>
    );
}