"use client";

import { useState } from "react";
import { useInventory } from "@/context/InventoryContext";
import { Plus, Briefcase, Calendar, MapPin, Clock, X, Trash2 } from "lucide-react";
import { Job, JobMaterial, InventoryItem } from "@/lib/mockData";

export default function JobsPage() {
    const { jobs, inventory, addJob } = useInventory();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    return (
        <div className="space-y-6 pt-6 pb-12 pr-6 h-full flex flex-col relative">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Jobs & Projects</h2>
                    <p className="text-slate-500 text-sm">Track materials used on job sites and deduct from inventory automatically.</p>
                </div>
                <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm shadow-blue-600/20"
                >
                    <Plus className="w-4 h-4" />
                    Log New Job
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {jobs.map((job) => (
                    <div key={job.id} className="glass-panel p-6 glass-panel-hover flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-blue-500" />
                                    {job.customerName}
                                </h3>
                                <p className="text-sm text-slate-500 font-mono mt-1">{job.id}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm text-slate-600 bg-slate-50/50 p-4 rounded-xl border border-white">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-slate-400" />
                                {new Date(job.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-slate-400" />
                                {job.hours} Hours
                            </div>
                            <div className="flex items-center gap-2 col-span-2">
                                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                                {job.location}
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 mt-2">Materials Used</p>
                            <div className="space-y-2">
                                {job.materialsUsed.map((mat, i) => (
                                    <div key={i} className="flex justify-between items-center bg-white/60 p-2.5 rounded-lg border border-slate-100 text-sm">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-700">{mat.productName}</span>
                                            <span className="text-xs text-slate-400 font-mono">{mat.sku}</span>
                                        </div>
                                        <div className="font-medium bg-blue-50 text-blue-700 px-2 py-1 rounded-md border border-blue-100">
                                            {mat.quantityUsed} {mat.unitType}
                                        </div>
                                    </div>
                                ))}
                                {job.materialsUsed.length === 0 && (
                                    <p className="text-sm text-slate-400 italic">No materials logged.</p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {jobs.length === 0 && (
                <div className="flex-1 glass-panel flex flex-col items-center justify-center p-12 text-center">
                    <Briefcase className="w-12 h-12 text-slate-300 mb-4" />
                    <h3 className="text-lg font-medium text-slate-800">No Jobs Found</h3>
                    <p className="text-sm text-slate-500 max-w-sm mt-2">Log your first job to deduct materials from your inventory automatically.</p>
                </div>
            )}

            <AddJobModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={addJob}
                inventory={inventory}
            />
        </div>
    );
}

function AddJobModal({ isOpen, onClose, onAdd, inventory }: { isOpen: boolean; onClose: () => void, onAdd: (j: Job) => void, inventory: InventoryItem[] }) {
    const [formData, setFormData] = useState({
        customerName: "",
        location: "",
        date: new Date().toISOString().split('T')[0],
        hours: 0,
    });

    const [materials, setMaterials] = useState<JobMaterial[]>([]);

    if (!isOpen) return null;

    const handleAddMaterialRow = () => {
        setMaterials([...materials, { sku: "", productName: "", quantityUsed: 0, unitType: "" }]);
    };

    const handleMaterialChange = (index: number, sku: string) => {
        const item = inventory.find(i => i.sku === sku);
        if (item) {
            const newMats = [...materials];
            newMats[index] = { ...newMats[index], sku: item.sku, productName: item.productName, unitType: item.unitType };
            setMaterials(newMats);
        }
    };

    const handleQuantityChange = (index: number, qty: number) => {
        const newMats = [...materials];
        newMats[index].quantityUsed = qty;
        setMaterials(newMats);
    };

    const handleRemoveMaterial = (index: number) => {
        const newMats = materials.filter((_, i) => i !== index);
        setMaterials(newMats);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Filter out incomplete material rows
        const validMaterials = materials.filter(m => m.sku !== "" && m.quantityUsed > 0);

        const newJob: Job = {
            id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
            ...formData,
            materialsUsed: validMaterials
        };

        onAdd(newJob);

        // Reset form for next time
        setFormData({ customerName: "", location: "", date: new Date().toISOString().split('T')[0], hours: 0 });
        setMaterials([]);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Log New Job</h2>
                        <p className="text-sm text-slate-500">Record job details and the materials used to deduct from inventory.</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Customer / Project Name</label>
                            <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition-all" value={formData.customerName} onChange={e => setFormData({ ...formData, customerName: e.target.value })} placeholder="e.g. Smith Garage Floor" />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Location Address</label>
                            <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition-all" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="123 Main St..." />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Date of Job</label>
                            <input required type="date" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition-all text-slate-700" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Total Hours</label>
                            <input required type="number" min="1" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition-all" value={formData.hours || ""} onChange={e => setFormData({ ...formData, hours: parseInt(e.target.value) || 0 })} placeholder="8" />
                        </div>
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Materials Used</h3>
                            <button type="button" onClick={handleAddMaterialRow} className="text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                                + Add Material
                            </button>
                        </div>

                        <div className="space-y-3">
                            {materials.map((mat, idx) => (
                                <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    <div className="flex-1 space-y-1">
                                        <select
                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/50 outline-none"
                                            value={mat.sku}
                                            onChange={(e) => handleMaterialChange(idx, e.target.value)}
                                            required
                                        >
                                            <option value="" disabled>Select an inventory item...</option>
                                            {inventory.map(item => (
                                                <option key={item.sku} value={item.sku}>
                                                    {item.sku} - {item.productName} ({item.currentStock} {item.unitType} in stock)
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="w-32 relative">
                                        <input
                                            type="number"
                                            min="0.1"
                                            step="0.1"
                                            required
                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/50 outline-none pr-12"
                                            value={mat.quantityUsed || ""}
                                            onChange={(e) => handleQuantityChange(idx, parseFloat(e.target.value) || 0)}
                                            placeholder="Qty"
                                        />
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium pointer-events-none">
                                            {mat.unitType || "Units"}
                                        </span>
                                    </div>
                                    <button type="button" onClick={() => handleRemoveMaterial(idx)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors mt-0.5">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                            {materials.length === 0 && (
                                <div className="text-center p-6 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                                    <p className="text-sm text-slate-500">No materials added to this job yet.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-6 border-t border-slate-100">
                        <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-600/20 transition-colors">
                            Save & Deduct
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
