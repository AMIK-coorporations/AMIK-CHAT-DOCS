import { Menu, Search, User, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
    onMenuClick: () => void;
    onOpenSearch: () => void;
}

export function Header({ onMenuClick, onOpenSearch }: HeaderProps) {
    return (
        <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="md:hidden text-secondary-text hover:text-primary-text transition-colors"
                >
                    <Menu size={24} />
                </button>

                {/* Search Bar - Hidden on small mobile, visible on larger */}
                <div className="relative hidden sm:block w-64 lg:w-96" onClick={onOpenSearch}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-secondary-text" />
                    </div>
                    <input
                        type="text"
                        placeholder="دستاویزات میں تلاش کریں..."
                        readOnly
                        className="block w-full pl-10 pr-3 py-2 border border-border rounded-lg leading-5 bg-background text-primary-text placeholder-secondary-text focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors cursor-pointer"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <span className="text-xs text-secondary-text border border-border px-1.5 py-0.5 rounded">Ctrl K</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    onClick={onOpenSearch}
                    className="sm:hidden text-secondary-text hover:text-primary-text p-2 rounded-full hover:bg-white/5"
                >
                    <Search size={20} />
                </button>
                <Link to="/settings" className="text-secondary-text hover:text-primary-text p-2 rounded-full hover:bg-white/5 transition-colors">
                    <Settings size={20} />
                </Link>
                <Link to="/profile" className="text-secondary-text hover:text-primary-text p-2 rounded-full hover:bg-white/5 transition-colors">
                    <User size={20} />
                </Link>
                <a
                    href="https://amikchat.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-background transition-all duration-300 font-medium text-sm ml-2"
                >
                    مرکزی ویب سائٹ
                </a>
            </div>
        </header>
    );
}
