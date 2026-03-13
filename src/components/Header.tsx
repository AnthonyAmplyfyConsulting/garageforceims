"use client";

import { Bell, Search, User } from "lucide-react";
import { useInventory } from "@/context/InventoryContext";

export function Header() {
    const { inventory } = useInventory();

    const lowStockCount = inventory.filter(item => item.status === "Low Stock" || item.status === "Out of Stock").length;

    return (
        <header className="h-16 flex items-center justify-between px-8 glass-panel border-b border-white/40 sticky top-0 z-20 m-4 rounded-2xl">
            <div className="flex-1 flex justify-start">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search inventory, locations..."
                        className="w-full pl-10 pr-4 py-2 bg-white/50 border border-slate-200/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-400"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative cursor-pointer hover:bg-white/60 p-2 rounded-full transition-colors">
                    <Bell className="w-5 h-5 text-slate-600" />
                    {lowStockCount > 0 && (
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
                    )}
                </div>

                <div className="flex items-center gap-3 pl-6 border-l border-slate-200/50">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-medium text-slate-700">Admin User</p>
                        <p className="text-xs text-slate-500">Garage Force</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-sm">
                        <User className="w-5 h-5" />
                    </div>
                </div>
            </div>
        </header>
    );
}
