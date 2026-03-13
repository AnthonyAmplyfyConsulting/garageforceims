"use client";

import { useInventory } from "@/context/InventoryContext";
import { Package, AlertTriangle, Layers, TrendingUp } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";

const COLORS = ["#3b82f6", "#06b6d4", "#8b5cf6", "#f43f5e", "#10b981"];

export default function Dashboard() {
  const { inventory } = useInventory();

  const totalItems = inventory.reduce((acc, item) => acc + item.currentStock, 0);
  const lowStockItems = inventory.filter(item => item.status === "Low Stock" || item.status === "Out of Stock").length;

  const uniqueCategories = Array.from(new Set(inventory.map(i => i.category))).length;
  const uniqueSuppliers = Array.from(new Set(inventory.map(i => i.supplier))).length;

  // Derive data for category distribution chart
  const categoryData = inventory.reduce((acc, item) => {
    const existing = acc.find(c => c.name === item.category);
    if (existing) {
      existing.value += item.currentStock;
    } else {
      acc.push({ name: item.category, value: item.currentStock });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Derive data for top stocked items
  const topStockData = [...inventory]
    .sort((a, b) => b.currentStock - a.currentStock)
    .slice(0, 5)
    .map(item => ({
      name: item.productName,
      stock: item.currentStock
    }));

  const statCards = [
    { title: "Total Stock", value: totalItems, icon: Package, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Low Stock Alerts", value: lowStockItems, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
    { title: "Categories", value: uniqueCategories, icon: Layers, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "Active Suppliers", value: uniqueSuppliers, icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <div className="space-y-6 pt-6 pb-12 pr-6">

      {/* Welcome Section */}
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Dashboard Overview</h2>
        <p className="text-slate-500 text-sm">Welcome back to your inventory command center.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <div key={i} className="glass-panel p-5 flex items-center justify-between glass-panel-hover group cursor-default">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-3xl font-bold text-slate-800">{stat.value}</h3>
            </div>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${stat.bg}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Bar Chart */}
        <div className="lg:col-span-2 glass-panel p-6 flex flex-col h-96">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Top Inventory Levels</h3>
            <p className="text-xs text-slate-500">Highest supplied items by quantity.</p>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topStockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="stock" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="glass-panel p-6 flex flex-col h-96">
          <div className="mb-2">
            <h3 className="text-lg font-bold text-slate-800">Stock by Category</h3>
          </div>
          <div className="flex-1 w-full min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-slate-800">{totalItems}</span>
              <span className="text-xs text-slate-500 font-medium">Items</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
