"use client";

import { useInventory } from "@/context/InventoryContext";
import { Users, Phone, Mail, Globe } from "lucide-react";

export default function SuppliersPage() {
    const { inventory } = useInventory();

    // Group inventory by supplier
    const supplierData = inventory.reduce((acc, item) => {
        if (!acc[item.supplier]) {
            acc[item.supplier] = {
                name: item.supplier,
                suppliedItems: 0,
            };
        }
        acc[item.supplier].suppliedItems += 1;
        return acc;
    }, {} as Record<string, { name: string; suppliedItems: number }>);

    const suppliers = Object.values(supplierData);

    return (
        <div className="space-y-6 pt-6 pb-12 pr-6 h-full flex flex-col">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Suppliers</h2>
                <p className="text-slate-500 text-sm">Manage your vendors and supply chain partners.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suppliers.map((supplier) => (
                    <div key={supplier.name} className="glass-panel p-6 glass-panel-hover group">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-100 to-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 shadow-sm shadow-slate-200">
                                <span className="text-lg font-bold">{supplier.name.charAt(0)}</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">{supplier.name}</h3>
                                <p className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-full inline-block mt-1 border border-blue-100">
                                    {supplier.suppliedItems} Products Supplied
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3 mt-4">
                            <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-slate-900 transition-colors cursor-pointer">
                                <Phone className="w-4 h-4 text-slate-400" />
                                +1 (555) 000-0000
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-slate-900 transition-colors cursor-pointer">
                                <Mail className="w-4 h-4 text-slate-400" />
                                contact@{supplier.name.toLowerCase().replace(/\s+/g, '')}.com
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-slate-900 transition-colors cursor-pointer border-t border-slate-100 pt-3">
                                <Globe className="w-4 h-4 text-slate-400" />
                                www.{supplier.name.toLowerCase().replace(/\s+/g, '')}.com
                            </div>
                        </div>

                        <div className="mt-6">
                            <button className="w-full py-2 bg-white/50 hover:bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors shadow-sm">
                                View Catalog
                            </button>
                        </div>
                    </div>
                ))}

                {suppliers.length === 0 && (
                    <div className="col-span-full glass-panel p-12 text-center flex flex-col items-center justify-center">
                        <Users className="w-12 h-12 text-slate-300 mb-4" />
                        <h3 className="text-lg font-medium text-slate-800">No Suppliers Found</h3>
                        <p className="text-sm text-slate-500 max-w-sm mt-2">Add inventory items to automatically populate your supplier list.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
