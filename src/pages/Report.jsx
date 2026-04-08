import React, { useMemo, useState } from "react";
import {
  FileDown,
  Download,
  Filter,
  Calendar,
  Search,
  MoreVertical,
  TrendingUp,
  Users,
  Activity,
  DollarSign,
  AlertCircle,
} from "lucide-react";
import UserNavbar from "../components/Navbar";

/**
 * Report.jsx — a clean, reusable report screen.
 *
 * Features
 * - Header with title, date range, quick filters, and export buttons
 * - KPI cards
 * - Search + table with sticky header
 * - Fully responsive, Tailwind CSS
 * - Minimal dependencies (lucide-react for icons)
 *
 * Usage
 * <Report
 *   title="Sales Report"
 *   rows={[{ id: 1, name: "Pro Plan", category: "Subscription", amount: 129.0, status: "Paid", date: "2025-08-20" }]}
 *   onExportCSV={() => {...}}
 *   onExportPDF={() => {...}}
 * />
 */

const DEFAULT_ROWS = [
  { id: 1, name: "Starter Plan", category: "Subscription", amount: 29.0, status: "Paid", date: "2025-08-15" },
  { id: 2, name: "Pro Plan", category: "Subscription", amount: 129.0, status: "Paid", date: "2025-08-20" },
  { id: 3, name: "Add-on Seats", category: "Usage", amount: 58.0, status: "Pending", date: "2025-08-21" },
  { id: 4, name: "One-time Setup", category: "Service", amount: 299.0, status: "Refunded", date: "2025-08-11" },
  { id: 5, name: "Enterprise", category: "Subscription", amount: 899.0, status: "Paid", date: "2025-08-23" },
];

const Stat = ({ icon: Icon, label, value, delta, warn }) => (
  <div className="rounded-2xl border bg-white/60 backdrop-blur p-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between">
      <div className={`p-2.5 rounded-xl ${warn ? "bg-red-50" : "bg-gray-100"}`}>
        <Icon className={`h-5 w-5 ${warn ? "text-red-600" : "text-gray-700"}`} />
      </div>
      {delta != null && (
        <div className={`text-xs font-medium ${delta >= 0 ? "text-green-600" : "text-red-600"} flex items-center gap-1`}>
          <TrendingUp className="h-4 w-4" />
          {delta > 0 ? "+" : ""}{delta}%
        </div>
      )}
    </div>
    <div className="mt-4">
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
      <div className="text-sm text-gray-500 mt-0.5">{label}</div>
    </div>
  </div>
);

export default function Report({ title = "Reports", rows = DEFAULT_ROWS, onExportCSV, onExportPDF }) {
  const [query, setQuery] = useState("");
  const [range, setRange] = useState({ from: "2025-08-01", to: "2025-08-31" });
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const inRange = (!range.from || r.date >= range.from) && (!range.to || r.date <= range.to);
      const inStatus = status === "All" || r.status === status;
      const inText = !q || `${r.name} ${r.category} ${r.status}`.toLowerCase().includes(q);
      return inRange && inStatus && inText;
    });
  }, [rows, query, range, status]);

  const totals = useMemo(() => {
    const paid = filtered.filter((r) => r.status === "Paid");
    const revenue = paid.reduce((sum, r) => sum + (r.amount || 0), 0);
    return {
      items: filtered.length,
      paid: paid.length,
      revenue: revenue.toFixed(2),
      conv: filtered.length ? Math.round((paid.length / filtered.length) * 100) : 0,
    };
  }, [filtered]);

  const handleCSV = () => {
    if (onExportCSV) return onExportCSV(filtered);
    // Fallback: generate a simple CSV in-browser
    const header = ["ID", "Name", "Category", "Amount", "Status", "Date"].join(",");
    const body = filtered
      .map((r) => [r.id, r.name, r.category, r.amount, r.status, r.date].join(","))
      .join("\n");
    const blob = new Blob([header + "\n" + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "_").toLowerCase()}_${range.from}_${range.to}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePDF = () => {
    if (onExportPDF) return onExportPDF(filtered);
    // Minimal placeholder — integrate your own PDF export (jsPDF/Print)
    alert("Connect your PDF exporter (e.g., jsPDF or a server render).");
  };

  return (
    
    <div className="mx-auto max-w-7xl p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-gray-500 mt-1">A concise view of your recent activity and performance.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-2xl border bg-white px-3 py-2">
              <Calendar className="h-4 w-4 text-gray-600" />
              <input
                type="date"
                value={range.from}
                onChange={(e) => setRange((r) => ({ ...r, from: e.target.value }))}
                className="outline-none text-sm"
              />
              <span className="text-gray-400">—</span>
              <input
                type="date"
                value={range.to}
                onChange={(e) => setRange((r) => ({ ...r, to: e.target.value }))}
                className="outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-2 rounded-2xl border bg-white px-3 py-2">
              <Filter className="h-4 w-4 text-gray-600" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="text-sm bg-transparent outline-none"
              >
                <option>All</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Refunded</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCSV}
              className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-medium hover:bg-gray-50"
            >
              <FileDown className="h-4 w-4" /> CSV
            </button>
            <button
              onClick={handlePDF}
              className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-medium hover:bg-gray-50"
            >
              <Download className="h-4 w-4" /> PDF
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Stat icon={Users} label="Items" value={totals.items} delta={null} />
        <Stat icon={Activity} label="Paid" value={totals.paid} delta={totals.conv} />
        <Stat icon={DollarSign} label="Revenue" value={`$${totals.revenue}`} delta={5} />
        <Stat icon={AlertCircle} label="Pending Issues" value={filtered.filter(r=>r.status!=="Paid").length} warn />
      </div>

      {/* Search + Table */}
      <div className="mt-6 rounded-2xl border bg-white overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b sticky top-0 bg-white/80 backdrop-blur z-10">
          <div className="flex items-center gap-2 flex-1 rounded-xl border px-3 py-2">
            <Search className="h-4 w-4 text-gray-600" />
            <input
              placeholder="Search by name, category, or status"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 outline-none text-sm"
            />
          </div>
          <button className="rounded-xl border px-2.5 py-2 hover:bg-gray-50" aria-label="More">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-2 font-medium">Name</th>
                <th className="text-left px-4 py-2 font-medium">Category</th>
                <th className="text-right px-4 py-2 font-medium">Amount</th>
                <th className="text-left px-4 py-2 font-medium">Status</th>
                <th className="text-left px-4 py-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-4 py-2 font-medium">{r.name}</td>
                  <td className="px-4 py-2 text-gray-600">{r.category}</td>
                  <td className="px-4 py-2 text-right">${r.amount?.toFixed ? r.amount.toFixed(2) : r.amount}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium border ${
                        r.status === "Paid"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : r.status === "Pending"
                          ? "bg-amber-50 text-amber-700 border-amber-200"
                          : "bg-rose-50 text-rose-700 border-rose-200"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-gray-600">{r.date}</td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    No results. Try adjusting filters or search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-xs text-gray-400 mt-4 text-center">
        Tip: use the CSV/PDF buttons to export the filtered dataset.
      </p>
    </div>
  );
}
