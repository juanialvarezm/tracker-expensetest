import React, { ReactNode } from 'react';
import { LayoutDashboard, Wallet, Settings, PlusCircle } from 'lucide-react';
import clsx from 'clsx';

interface LayoutProps {
    children: ReactNode;
    onAddClick?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onAddClick }) => {
    return (
        <div className="flex min-h-screen bg-slate-950 text-slate-50 font-inter">
            {/* Sidebar - Desktop */}
            <aside className="hidden md:flex flex-col w-20 lg:w-64 border-r border-slate-800 p-4 bg-slate-900/50 backdrop-blur-xl fixed h-full z-10 top-0 left-0 bottom-0">
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                        <Wallet className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold text-xl hidden lg:block tracking-tight">SubManager</span>
                </div>

                <nav className="space-y-2 flex-1">
                    <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
                    {/* <NavItem icon={<Bell />} label="Alerts" /> */}
                    <NavItem icon={<Settings />} label="Settings" />
                </nav>

                <div className="pt-4 border-t border-slate-800">
                    <button
                        onClick={onAddClick}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-xl p-3 flex items-center justify-center lg:justify-start gap-3 transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                        <PlusCircle className="w-5 h-5" />
                        <span className="hidden lg:block font-medium">Add New</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Nav */}
            <div className="md:hidden fixed bottom-0 w-full bg-slate-900 border-t border-slate-800 p-4 z-50 flex justify-around backdrop-blur-md bg-opacity-90">
                <button className="text-blue-500"><LayoutDashboard /></button>
                <button onClick={onAddClick} className="bg-blue-600 p-3 rounded-full -mt-8 shadow-lg shadow-blue-500/30 text-white"><PlusCircle /></button>
                <button className="text-slate-500"><Settings /></button>
            </div>

            {/* Main Content */}
            <main className="flex-1 md:ml-20 lg:ml-64 p-4 md:p-8 overflow-y-auto min-h-screen">
                <div className="max-w-7xl mx-auto space-y-8 pb-20 md:pb-0">
                    {children}
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) => (
    <button className={clsx(
        "flex items-center gap-3 w-full p-3 rounded-xl transition-all text-left",
        active ? "bg-blue-500/10 text-blue-400" : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
    )}>
        {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement<any>, { size: 20 }) : icon}
        <span className="hidden lg:block font-medium">{label}</span>
    </button>
);
