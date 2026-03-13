"use client";

import { useInventory } from "@/context/InventoryContext";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

export function GlobalAlert() {
    const { alert, clearAlert } = useInventory();

    if (!alert) return null;

    const isCritical = alert.type === "critical";

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-lg px-4 animate-in slide-in-from-top-4 fade-in duration-300">
            <div
                className={`flex items-start gap-4 p-4 rounded-xl shadow-xl border ${isCritical
                    ? "bg-rose-50 border-rose-200/60 shadow-rose-900/10"
                    : "bg-emerald-50 border-emerald-200/60 shadow-emerald-900/10"
                    }`}
            >
                <div className={`mt-0.5 rounded-full p-1 ${isCritical ? "bg-rose-100/50 text-rose-600" : "bg-emerald-100/50 text-emerald-600"}`}>
                    {isCritical ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                </div>

                <div className="flex-1">
                    <h3 className={`text-sm font-bold ${isCritical ? "text-rose-900" : "text-emerald-900"}`}>
                        {isCritical ? "Stock Alert" : "Success"}
                    </h3>
                    <p className={`text-sm mt-1 ${isCritical ? "text-rose-700" : "text-emerald-700"}`}>
                        {alert.message}
                    </p>
                </div>

                <button
                    onClick={clearAlert}
                    className={`p-1.5 rounded-md transition-colors ${isCritical ? "text-rose-400 hover:text-rose-600 hover:bg-rose-100" : "text-emerald-400 hover:text-emerald-600 hover:bg-emerald-100"
                        }`}
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
