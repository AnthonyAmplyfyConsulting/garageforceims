"use client";

import { useState } from "react";
import { useInventory } from "@/context/InventoryContext";
import { X } from "lucide-react";

export function AddInventoryModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { addInventoryItem } = useInventory();

    const [formData, setFormData] = useState({
        sku: "",
        productName: "",
        category: "",
        unitType: "Gallons",
        currentStock: 0,
        minThreshold: 0,
        reorderQty: 0,
        supplier: "",
        location: "Warehouse A",
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Auto-calculate status
        let status: "In Stock" | "Low Stock" | "Out of Stock" = "In Stock";
        if (formData.currentStock === 0) status = "Out of Stock";
        else if (formData.currentStock <= formData.minThreshold) status = "Low Stock";

        addInventoryItem({
            ...formData,
            lastUpdated: new Date().toISOString().split("T")[0],
            status,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-200">
                <div className="flex items-center justify-between p-6 border-b border-slate-100">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Add New Item</h2>
                        <p className="text-sm text-slate-500">Enter product information to add to your inventory.</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Product Name</label>
                            <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none" value={formData.productName} onChange={e => setFormData({ ...formData, productName: e.target.value })} placeholder="e.g. Concrete Sealer" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">SKU</label>
                            <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none" value={formData.sku} onChange={e => setFormData({ ...formData, sku: e.target.value })} placeholder="e.g. GF-500" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Category</label>
                            <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} placeholder="e.g. Coatings" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Supplier</label>
                            <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none" value={formData.supplier} onChange={e => setFormData({ ...formData, supplier: e.target.value })} placeholder="e.g. Sherwin Williams" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Current Stock</label>
                            <input required type="number" min="0" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none" value={formData.currentStock} onChange={e => setFormData({ ...formData, currentStock: parseInt(e.target.value) || 0 })} />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Minimum Threshold</label>
                            <input required type="number" min="0" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none" value={formData.minThreshold} onChange={e => setFormData({ ...formData, minThreshold: parseInt(e.target.value) || 0 })} />
                        </div>

                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-100">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-600/20 transition-colors">
                            Add Item
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
