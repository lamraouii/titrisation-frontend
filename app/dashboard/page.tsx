"use client";

import { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import KpiCard from "@/components/KpiCard";

import {
    getCountriesBenchmark,
    getTypesBenchmark,
    getSectorsBenchmark,
} from "@/services/benchmark";

export default function Dashboard() {
    // 📦 STATE
    const [countries, setCountries] = useState<any[]>([]);
    const [types, setTypes] = useState<any[]>([]);
    const [sectors, setSectors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // 📥 FETCH DATA
    useEffect(() => {
        async function loadData() {
            try {
                const [c, t, s] = await Promise.all([
                    getCountriesBenchmark(),
                    getTypesBenchmark(),
                    getSectorsBenchmark(),
                ]);

                setCountries(c || []);
                setTypes(t || []);
                setSectors(s || []);
            } catch (err) {
                console.error("Dashboard error:", err);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    // 🧠 KPIs
    const totalOperations = countries.reduce(
        (sum, i) => sum + (i.value || 0),
        0
    );

    const totalSectors = sectors.length;
    const totalTypes = types.length;

    const debt = types.find((t) => t.label === "Debt")?.value || 0;
    const equity = types.find((t) => t.label === "Equity")?.value || 0;

    // 🥧 PIE DATA
    const pieData = [
        { name: "Debt", value: debt },
        { name: "Equity", value: equity },
    ];

    const COLORS = ["#3b82f6", "#10b981"];

    // ⏳ LOADING
    if (loading) {
        return (
            <div className="p-6 text-lg font-medium">
                Loading dashboard...
            </div>
        );
    }

    const marketInsight = () => {
        const debt = types.find(t => t.label === "Debt")?.value || 0;
        const equity = types.find(t => t.label === "Equity")?.value || 0;

        if (debt > equity) {
            return "Debt dominates the securitization market structure.";
        }

        if (equity > debt) {
            return "Equity is strongly represented in the market.";
        }

        return "Market is balanced between Debt and Equity.";
    };
    const marketAlert = () => {
        if (countries.length > 5) {
            return "Highly diversified geographic market.";
        }

        if (countries.length <= 2) {
            return "Market concentration risk detected.";
        }

        return "Moderate geographic diversification.";
    };

    return (
        <div className="p-6 space-y-8 bg-gray-50 min-h-screen">

            {/* HEADER */}
            <div>
                <h1 className="text-3xl font-bold">
                    Dashboard Titrisation 📊
                </h1>
                <p className="text-gray-500">
                    Benchmark intelligence: Morocco vs Europe
                </p>
            </div>

            {/* KPI CARDS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard title="Operations" value={totalOperations} />
                <KpiCard title="Countries" value={countries.length} />
                <KpiCard title="Sectors" value={totalSectors} />
                <KpiCard title="Types" value={totalTypes} />
            </div>

            {/* CHARTS GRID */}
            <div className="grid md:grid-cols-2 gap-6">

                {/* BAR CHART */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-semibold mb-4">
                        Operations by Country
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={countries}>
                            <XAxis dataKey="label" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value" fill="#3b82f6" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* PIE CHART */}
                <div className="bg-white p-4 rounded-xl shadow">
                    <h2 className="font-semibold mb-4">
                        Debt vs Equity
                    </h2>

                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={100}
                                label
                            >
                                {pieData.map((_, index) => (
                                    <Cell
                                        key={index}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid md:grid-cols-2 gap-4">

                    {/* INSIGHT */}
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
                        <h2 className="font-semibold text-blue-700">
                            Market Insight 🧠
                        </h2>
                        <p className="text-blue-600 mt-2">
                            {marketInsight()}
                        </p>
                    </div>

                    {/* ALERT */}
                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
                        <h2 className="font-semibold text-yellow-700">
                            Risk Alert ⚠️
                        </h2>
                        <p className="text-yellow-600 mt-2">
                            {marketAlert()}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}