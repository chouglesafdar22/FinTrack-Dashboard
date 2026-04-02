"use client";
import { useFinance } from "@/context/FinanceContext";

export default function RoleSwitcher() {
    const { role, setRole } = useFinance();

    return (
        <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-600">Role:</label>
            <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
            >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
            </select>
        </div>
    );
}