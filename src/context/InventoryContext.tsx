"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { InventoryItem, initialInventory, Job, initialJobs } from "@/lib/mockData";

type AlertMessage = {
    message: string;
    type: "critical" | "info" | "success";
};

interface InventoryContextType {
    inventory: InventoryItem[];
    jobs: Job[];
    alert: AlertMessage | null;
    addInventoryItem: (item: InventoryItem) => void;
    updateInventoryItem: (sku: string, updatedItem: Partial<InventoryItem>) => void;
    deleteInventoryItem: (sku: string) => void;
    addJob: (job: Job) => void;
    clearAlert: () => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function InventoryProvider({ children }: { children: ReactNode }) {
    const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
    const [jobs, setJobs] = useState<Job[]>(initialJobs);
    const [alert, setAlert] = useState<AlertMessage | null>(null);

    const addInventoryItem = (item: InventoryItem) => {
        setInventory((prev) => [...prev, item]);
    };

    const updateInventoryItem = (sku: string, updatedItem: Partial<InventoryItem>) => {
        setInventory((prev) =>
            prev.map((item) => {
                if (item.sku === sku) {
                    const newItem = { ...item, ...updatedItem, lastUpdated: new Date().toISOString().split("T")[0] };
                    // Recalculate status
                    if (newItem.currentStock === 0) newItem.status = "Out of Stock";
                    else if (newItem.currentStock <= newItem.minThreshold) newItem.status = "Low Stock";
                    else newItem.status = "In Stock";
                    return newItem;
                }
                return item;
            })
        );
    };

    const deleteInventoryItem = (sku: string) => {
        setInventory((prev) => prev.filter((item) => item.sku !== sku));
    };

    const addJob = (newJob: Job) => {
        // Add the job
        setJobs(prev => [newJob, ...prev]);

        // Deduct materials from inventory
        let thresholdBreached = false;
        const criticalItemNames: string[] = [];

        setInventory(prev => {
            const nextInventory = [];
            for (const item of prev) {
                const materialUsed = newJob.materialsUsed.find(m => m.sku === item.sku);
                if (materialUsed) {
                    const newStock = Math.max(0, item.currentStock - materialUsed.quantityUsed);

                    let newStatus = item.status;
                    if (newStock === 0) newStatus = "Out of Stock";
                    else if (newStock <= item.minThreshold) newStatus = "Low Stock";
                    else newStatus = "In Stock";

                    // The user wants an alert ANYTIME it drops below minThreshold, even if it already was.
                    if (newStock <= item.minThreshold) {
                        thresholdBreached = true;
                        if (!criticalItemNames.includes(item.productName)) {
                            criticalItemNames.push(item.productName);
                        }
                    }

                    nextInventory.push({ ...item, currentStock: newStock, status: newStatus, lastUpdated: new Date().toISOString().split("T")[0] });
                } else {
                    nextInventory.push(item);
                }
            }
            return nextInventory;
        });

        // We use a small setTimeout so React processes the state batch before checking thresholdBreached
        setTimeout(() => {
            if (thresholdBreached) {
                setAlert({
                    type: "critical",
                    message: `CRITICAL ALERT: Material below threshold for ${criticalItemNames.join(", ")}. Please reorder immediately.`
                });
            } else {
                setAlert({
                    type: "success",
                    message: "Job added successfully! Inventory deducted."
                });
                setTimeout(() => setAlert(null), 3000); // clear success alert automatically
            }
        }, 50);
    };

    const clearAlert = () => setAlert(null);

    return (
        <InventoryContext.Provider value={{
            inventory, jobs, alert,
            addInventoryItem, updateInventoryItem, deleteInventoryItem,
            addJob, clearAlert
        }}>
            {children}
        </InventoryContext.Provider>
    );
}

export function useInventory() {
    const context = useContext(InventoryContext);
    if (context === undefined) {
        throw new Error("useInventory must be used within an InventoryProvider");
    }
    return context;
}
