"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, MapPin, Users, Settings, ClipboardList } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Jobs", href: "/jobs", icon: ClipboardList },
    { name: "Locations", href: "/locations", icon: MapPin },
    { name: "Suppliers", href: "/suppliers", icon: Users },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 flex flex-col glass-panel shadow-sm border-r border-white/40 min-h-[calc(100vh-2rem)] m-4 mr-0 rounded-2xl relative z-10 overflow-hidden">
            {/* Logo Area */}
            <div className="p-6 border-b border-white/20">
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    GarageForce
                </h1>
                <p className="text-xs text-slate-500 font-medium tracking-wide">Enterprise Inventory</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100/50"
                                    : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive ? "text-blue-600" : "text-slate-400")} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Settings / Footer Area */}
            <div className="p-4 mt-auto border-t border-white/20">
                <Link
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-white/60 transition-all duration-200"
                >
                    <Settings className="w-5 h-5 text-slate-400" />
                    Settings
                </Link>
            </div>
        </aside>
    );
}
