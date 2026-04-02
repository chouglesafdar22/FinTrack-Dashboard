"use client";
import RoleSwitcher from "./RoleSwitcher";

export default function Navbar() {
    return (
        <header className="mb-8 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">FinTrack Dashboard</h1>
                <p className="mt-1 text-sm text-slate-500">
                    Monitor income, expenses, and spending insights
                </p>
            </div>

            <RoleSwitcher />
        </header>
    )
}