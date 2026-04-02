"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

export default function BalanceTrendChart() {

    const monthlyData = [
        { month: "Jan", balance: 18000 },
        { month: "Feb", balance: 10000 },
        { month: "Mar", balance: 21000 },
        { month: "Apr", balance: 3732 },
    ];

    return (
        <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Balance Trend
            </h2>

            <div className="h-75 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line
                            type="monotone"
                            dataKey="balance"
                            stroke="#4f46e5"
                            strokeWidth={3}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}