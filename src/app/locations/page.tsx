"use client";

import { useInventory } from "@/context/InventoryContext";
import { MapPin, Box } from "lucide-react";

export default function LocationsPage() {
    const { inventory } = useInventory();

    // Group inventory by location
    const locationData = inventory.reduce((acc, item) => {
        if (!acc[item.location]) {
            acc[item.location] = {
                name: item.location,
                totalItems: 0,
                totalStock: 0,
                lowStockItems: 0,
            };
        }
        acc[item.location].totalItems += 1;
        acc[item.location].totalStock += item.currentStock;
        if (item.status === "Low Stock" || item.status === "Out of Stock") {
            acc[item.location].lowStockItems += 1;
        }
        return acc;
    }, {} as Record<string, { name: string; totalItems: number; totalStock: number; lowStockItems: number }>);

    const locations = Object.values(locationData);

    return (
        <div className="space-y-6 pt-6 pb-12 pr-6 h-full flex flex-col">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Locations & Warehouses</h2>
                <p className="text-slate-500 text-sm">Overview of stock distribution across your facilities.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {locations.map((loc) => (
                    <div key={loc.name} className="glass-panel p-6 glass-panel-hover group relative overflow-hidden">
                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>

                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800">{loc.name}</h3>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium mb-1">Total SKUs</p>
                                <p className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                    <Box className="w-4 h-4 text-slate-400" />
                                    {loc.totalItems}
                                </p>
                            </div>
                            <div className="bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                                <p className="text-xs text-slate-500 font-medium mb-1">Total Stock</p>
                                <p className="text-xl font-bold text-slate-800">{loc.totalStock}</p>
                            </div>
                            <div className="col-span-2 bg-rose-50/50 p-3 rounded-lg border border-rose-100">
                                <p className="text-xs text-rose-600/70 font-medium mb-1">Low Stock Items</p>
                                <p className="text-xl font-bold text-rose-600">{loc.lowStockItems}</p>
                            </div>
                        </div>
                    </div>
                ))}

                {locations.length === 0 && (
                    <div className="col-span-full glass-panel p-12 text-center flex flex-col items-center justify-center">
                        <MapPin className="w-12 h-12 text-slate-300 mb-4" />
                        <h3 className="text-lg font-medium text-slate-800">No Locations Found</h3>
                        <p className="text-sm text-slate-500 max-w-sm mt-2">Add inventory items to see your warehouse distribution here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
