import { useEffect, useState } from 'react';
import { Search as SearchIcon, X, FileText, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Fuse from 'fuse.js';
import { allDocs } from '../data/docs';

interface SearchProps {
    isOpen: boolean;
    onClose: () => void;
}

export function Search({ isOpen, onClose }: SearchProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<typeof allDocs>([]);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const navigate = useNavigate();

    const fuse = new Fuse(allDocs, {
        keys: ['title', 'content'],
        threshold: 0.3,
        includeMatches: true
    });

    useEffect(() => {
        if (query) {
            const searchResults = fuse.search(query).map(result => result.item);
            setResults(searchResults.slice(0, 5));
            setSelectedIndex(0);
        } else {
            setResults([]);
        }
    }, [query]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex(prev => (prev + 1) % results.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex(prev => (prev - 1 + results.length) % results.length);
            } else if (e.key === 'Enter' && results.length > 0) {
                handleSelect(results[selectedIndex].id);
            } else if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, results, selectedIndex, onClose]);

    const handleSelect = (id: string) => {
        navigate(getDocPath(id));
        onClose();
        setQuery('');
    };

    // Helper to determine path based on doc ID
    // This assumes a simple mapping, might need adjustment based on actual routing
    const getDocPath = (id: string) => {
        // We might need to store the category/path in the doc item itself for easier routing
        // For now, let's try to infer or map common ones
        if (id.includes('profile')) return '/profile';
        if (id.includes('security')) return '/security';
        if (id.includes('location')) return '/location';
        // Add more specific mappings or update docs.ts to include 'path'
        return `/docs/${id}`;
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="fixed left-1/2 top-[20%] -translate-x-1/2 w-full max-w-xl z-50 px-4"
                    >
                        <div className="bg-card border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[60vh]">
                            <div className="flex items-center px-4 py-3 border-b border-border gap-3">
                                <SearchIcon className="w-5 h-5 text-muted-foreground" />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="تلاش کریں... (Search)"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground font-urdu dir-rtl text-right"
                                />
                                <button onClick={onClose} className="p-1 hover:bg-muted rounded-md transition-colors">
                                    <X className="w-5 h-5 text-muted-foreground" />
                                </button>
                            </div>

                            <div className="overflow-y-auto p-2">
                                {results.length === 0 && query && (
                                    <div className="text-center py-8 text-muted-foreground font-urdu">
                                        کوئی نتائج نہیں ملے
                                    </div>
                                )}

                                {results.length === 0 && !query && (
                                    <div className="text-center py-8 text-muted-foreground font-urdu">
                                        تلاش کرنے کے لیے ٹائپ کریں
                                    </div>
                                )}

                                {results.map((doc, index) => (
                                    <button
                                        key={doc.id}
                                        onClick={() => handleSelect(doc.id)}
                                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-right transition-colors group ${index === selectedIndex ? 'bg-primary/10' : 'hover:bg-muted/50'
                                            }`}
                                    >
                                        <ChevronRight className={`w-4 h-4 text-muted-foreground ${index === selectedIndex ? 'text-primary' : ''}`} />
                                        <div className="flex-1 min-w-0">
                                            <h3 className={`font-urdu font-medium truncate ${index === selectedIndex ? 'text-primary' : 'text-foreground'}`}>
                                                {doc.title}
                                            </h3>
                                        </div>
                                        <FileText className="w-4 h-4 text-muted-foreground opacity-50" />
                                    </button>
                                ))}
                            </div>

                            <div className="px-4 py-2 border-t border-border bg-muted/30 flex items-center justify-between text-xs text-muted-foreground">
                                <div className="flex gap-2">
                                    <span className="bg-background border border-border px-1.5 py-0.5 rounded">↵</span>
                                    <span>to select</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className="bg-background border border-border px-1.5 py-0.5 rounded">Esc</span>
                                    <span>to close</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
