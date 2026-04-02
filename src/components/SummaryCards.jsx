"use client";
import { useFinance } from "@/context/FinanceContext";
import { getSummaryData } from "@/utils/calculations";

export default function SummaryCards() {
    const { transactions } = useFinance();
    const { income, expenses, balance } = getSummaryData(transactions);

    const cards = [
        {
            title: "Total Balance",
            value: balance,
            style: "bg-indigo-50 text-indigo-700",
        },
        {
            title: "Total Income",
            value: income,
            style: "bg-green-50 text-green-700",
        },
        {
            title: "Total Expenses",
            value: expenses,
            style: "bg-red-50 text-red-700",
        },
    ];

    return (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
                <div
                    key={card.title}
                    className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                    <p className="text-sm font-medium text-slate-500">{card.title}</p>
                    <div className={`mt-4 inline-block rounded-xl px-4 py-2 ${card.style}`}>
                        <h2 className="text-2xl font-bold">₹ {card.value.toLocaleString('en-IN')}</h2>
                    </div>
                </div>
            ))}
        </section>
    )
}