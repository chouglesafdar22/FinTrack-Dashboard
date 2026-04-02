"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { transactions as initialTransactions } from "@/data/transactions";

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
    const [transactions, setTransactions] = useState([]);
    const [role, setRole] = useState("viewer");
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [sortBy, setSortBy] = useState("latest");

    // Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("transactions");

        if (saved) {
            setTransactions(JSON.parse(saved));
        } else {
            setTransactions(initialTransactions);
        }
    }, []);

    // Save to localStorage
    useEffect(() => {
        if (transactions.length > 0) {
            localStorage.setItem("transactions", JSON.stringify(transactions));
        }
    }, [transactions]);

    const filteredTransactions = useMemo(() => {
        let data = [...transactions];

        if (filterType !== "all") {
            data = data.filter((item) => item.type === filterType);
        }

        if (search.trim()) {
            data = data.filter(
                (item) =>
                    item.title.toLowerCase().includes(search.toLowerCase()) ||
                    item.category.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (sortBy === "latest") {
            data.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sortBy === "oldest") {
            data.sort((a, b) => new Date(a.date) - new Date(b.date));
        } else if (sortBy === "high") {
            data.sort((a, b) => b.amount - a.amount);
        } else if (sortBy === "low") {
            data.sort((a, b) => a.amount - b.amount);
        }

        return data;
    }, [transactions, search, filterType, sortBy]);

    return (
        <FinanceContext.Provider
            value={{
                transactions,
                setTransactions,
                filteredTransactions,
                role,
                setRole,
                search,
                setSearch,
                filterType,
                setFilterType,
                sortBy,
                setSortBy,
            }}
        >
            {children}
        </FinanceContext.Provider>
    );
}

export function useFinance() {
    return useContext(FinanceContext);
}