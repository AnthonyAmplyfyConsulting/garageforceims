export type InventoryItem = {
    sku: string;
    productName: string;
    category: string;
    unitType: string;
    currentStock: number;
    minThreshold: number;
    reorderQty: number;
    supplier: string;
    location: string;
    lastUpdated: string;
    status: "In Stock" | "Low Stock" | "Out of Stock";
};

export const initialInventory: InventoryItem[] = [
    {
        sku: "GF-101",
        productName: "Polyurea Base Coat",
        category: "Coatings",
        unitType: "Gallons",
        currentStock: 42,
        minThreshold: 20,
        reorderQty: 40,
        supplier: "Garage Force Supply",
        location: "Warehouse A",
        lastUpdated: "2026-03-12",
        status: "In Stock",
    },
    {
        sku: "GF-102",
        productName: "Polyaspartic Topcoat",
        category: "Coatings",
        unitType: "Gallons",
        currentStock: 18,
        minThreshold: 20,
        reorderQty: 40,
        supplier: "Garage Force Supply",
        location: "Warehouse A",
        lastUpdated: "2026-03-12",
        status: "Low Stock",
    },
    {
        sku: "GF-201",
        productName: "Decorative Flake – Granite",
        category: "Flake",
        unitType: "Bags",
        currentStock: 65,
        minThreshold: 30,
        reorderQty: 60,
        supplier: "ColorChip",
        location: "Warehouse B",
        lastUpdated: "2026-03-12",
        status: "In Stock",
    },
    {
        sku: "GF-202",
        productName: "Decorative Flake – Domino",
        category: "Flake",
        unitType: "Bags",
        currentStock: 25,
        minThreshold: 30,
        reorderQty: 60,
        supplier: "ColorChip",
        location: "Warehouse B",
        lastUpdated: "2026-03-12",
        status: "Low Stock",
    },
    {
        sku: "GF-301",
        productName: "Moisture Vapor Barrier",
        category: "Primer",
        unitType: "Kits",
        currentStock: 15,
        minThreshold: 10,
        reorderQty: 20,
        supplier: "Sherwin Williams",
        location: "Warehouse A",
        lastUpdated: "2026-03-12",
        status: "In Stock",
    },
    {
        sku: "GF-401",
        productName: "Crack Filler",
        category: "Repair",
        unitType: "Tubes",
        currentStock: 12,
        minThreshold: 15,
        reorderQty: 30,
        supplier: "Sika",
        location: "Warehouse A",
        lastUpdated: "2026-03-12",
        status: "Low Stock",
    },
];

export type JobMaterial = {
    sku: string;
    productName: string;
    quantityUsed: number;
    unitType: string;
};

export type Job = {
    id: string;
    customerName: string;
    location: string;
    date: string;
    hours: number;
    materialsUsed: JobMaterial[];
};

export const initialJobs: Job[] = [
    {
        id: "JOB-001",
        customerName: "Smith Residence",
        location: "123 Main St, Springfield",
        date: "2026-03-10",
        hours: 12,
        materialsUsed: [
            { sku: "GF-101", productName: "Polyurea Base Coat", quantityUsed: 5, unitType: "Gallons" },
            { sku: "GF-201", productName: "Decorative Flake – Granite", quantityUsed: 10, unitType: "Bags" },
        ]
    },
    {
        id: "JOB-002",
        customerName: "Johnson Auto Repair",
        location: "456 Industrial Blvd",
        date: "2026-03-11",
        hours: 24,
        materialsUsed: [
            { sku: "GF-101", productName: "Polyurea Base Coat", quantityUsed: 12, unitType: "Gallons" },
            { sku: "GF-102", productName: "Polyaspartic Topcoat", quantityUsed: 10, unitType: "Gallons" },
            { sku: "GF-301", productName: "Moisture Vapor Barrier", quantityUsed: 4, unitType: "Kits" },
        ]
    }
];
