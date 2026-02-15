import { clsx } from 'clsx';
import { NavLink } from 'react-router-dom';
import { navigation } from '../../data/navigation';
import { X } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    return (
        <>
            {/* Mobile Backdrop */}
            <div
                className={clsx(
                    "fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Sidebar Content */}
            <aside className={clsx(
                "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 md:static md:translate-x-0 flex flex-col",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between p-4 border-b border-border h-16">
                    <div className="flex items-center gap-2">
                        <img src="/favicon-large.png" alt="AMIK Chat" className="w-8 h-8 rounded object-contain" />
                        <span className="font-bold text-lg text-primary-text font-urdu">دستاویزات</span>
                    </div>
                    <button onClick={onClose} className="md:hidden text-secondary-text hover:text-primary-text">
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.href}
                            to={item.href}
                            onClick={onClose}
                            className={({ isActive }) => clsx(
                                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 group text-sm font-medium",
                                isActive
                                    ? "bg-primary/10 text-primary border-r-2 border-primary"
                                    : "text-secondary-text hover:bg-white/5 hover:text-primary-text"
                            )}
                        >
                            <item.icon size={20} className={clsx("transition-colors", ({ isActive }: { isActive: boolean }) => isActive ? "text-primary" : "text-secondary-text group-hover:text-primary")} />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-border">
                    <div className="text-xs text-center text-secondary-text">
                        &copy; ۲۰۲۶ اے ایم آئی کے چیٹ
                    </div>
                </div>
            </aside>
        </>
    );
}
