import React from "react";
import { TrendingUp, Users, Activity, DollarSign, PieChart, BarChart3 } from "lucide-react";
// import { div, div } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart as RPieChart, Pie, Cell, BarChart, Bar } from "recharts";
import UserNavbar from "../components/Navbar";

/**
 * Analytics.jsx — dashboard-style analytics view
 * - KPI cards
 * - Line chart (trends)
 * - Pie chart (distribution)
 * - Bar chart (comparisons)
 */

const lineData = [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 55 },
    { day: "Wed", value: 30 },
    { day: "Thu", value: 70 },
    { day: "Fri", value: 50 },
    { day: "Sat", value: 90 },
    { day: "Sun", value: 65 },
];

const pieData = [
    { name: "Subscriptions", value: 60 },
    { name: "Services", value: 25 },
    { name: "Add-ons", value: 15 },
];

const barData = [
    { name: "Q1", revenue: 12000 },
    { name: "Q2", revenue: 18000 },
    { name: "Q3", revenue: 15000 },
    { name: "Q4", revenue: 22000 },
];

const COLORS = ["#10b981", "#3b82f6", "#f59e0b"];

const StatCard = ({ icon: Icon, label, value, trend }) => (
    <div className="rounded-2xl shadow-sm">
        <div className="p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-gray-100">
                    <Icon className="h-5 w-5 text-gray-700" />
                </div>
                {trend != null && (
                    <span className={`text-xs font-medium ${trend >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {trend > 0 ? "+" : ""}{trend}%
                    </span>
                )}
            </div>
            <div>
                <div className="text-2xl font-semibold">{value}</div>
                <div className="text-sm text-gray-500">{label}</div>
            </div>
        </div>
    </div>
);

export default function Analytics() {
    return (
            <div className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h1>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    <StatCard icon={Users} label="Active Users" value="12.4k" trend={12} />
                    <StatCard icon={Activity} label="Sessions" value="32.8k" trend={-3} />
                    <StatCard icon={DollarSign} label="Revenue" value="$45.2k" trend={8} />
                    <StatCard icon={TrendingUp} label="Conversion" value="3.8%" trend={1.5} />
                </div>

                {/* Line Chart */}
                <div className="rounded-2xl shadow-sm">
                    <div className="p-4">
                        <h2 className="font-semibold mb-3 flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Weekly Trends</h2>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={lineData}>
                                    <XAxis dataKey="day" stroke="#9ca3af" />
                                    <YAxis stroke="#9ca3af" />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Pie + Bar Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="rounded-2xl shadow-sm">
                        <div className="p-4">
                            <h2 className="font-semibold mb-3 flex items-center gap-2"><PieChart className="h-4 w-4" /> Revenue Split</h2>
                            <div className="h-64 flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RPieChart>
                                        <Pie data={pieData} dataKey="value" outerRadius={80} label>
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </RPieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl shadow-sm">
                        <div className="p-4">
                            <h2 className="font-semibold mb-3 flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Quarterly Revenue</h2>
                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={barData}>
                                        <XAxis dataKey="name" stroke="#9ca3af" />
                                        <YAxis stroke="#9ca3af" />
                                        <Tooltip />
                                        <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    );
}