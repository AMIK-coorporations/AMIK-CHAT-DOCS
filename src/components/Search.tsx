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
        let path = '/';

        // Map IDs to their respective pages
        if (id === 'support') path = '/contact';
        else if (['intro', 'create-account', 'first-login', 'profile-setup'].includes(id)) path = '/getting-started';
        else if (['send-message', 'message-types', 'manage-messages', 'group-chats'].includes(id)) path = '/messaging';
        else if (['send-photos', 'send-files'].includes(id)) path = '/media';
        else if (['voice-call', 'video-call'].includes(id)) path = '/calls';
        else if (['add-contact', 'manage-contacts'].includes(id)) path = '/contacts';
        else if (['my-code', 'scan-code'].includes(id)) path = '/qr-code';
        else if (['fast-chat', 'qr-scanner', 'voice-recorder', 'file-selector', 'location-share'].includes(id)) path = '/mini-programs';
        else if (['share-location', 'live-location'].includes(id)) path = '/location';
        else if (['account', 'theme', 'notifications', 'privacy', 'data-storage'].includes(id)) path = '/settings';
        else if (['password', '2fa'].includes(id)) path = '/security';
        else if (['forgot-password', 'no-message'].includes(id)) path = '/faq';
        else if (['connection', 'crash'].includes(id)) path = '/troubleshooting';
        // Handle potential duplicate 'intro' (usually typically getting-started is default, but let's be safe)
        // If we missed any specific ID mapping, fallback to checking includes or default
        else if (id.includes('profile')) path = '/profile';
        else if (id.includes('security')) path = '/security';
        else path = `/docs/${id}`; // Fallback

        // Navigate to the page and scroll to the section
        navigate(path);

        // If using hash scrolling, we might want to append hash
        // navigate(`${path}#${id}`); 

        onClose();
        setQuery('');
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="relative w-full max-w-lg bg-card border border-border rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col"
                    >
                        {/* Search Input */}
                        <div className="flex items-center px-4 h-14 border-b border-border gap-3">
                            <SearchIcon className="w-5 h-5 text-muted-foreground" />
                            <input
                                autoFocus
                                dir="rtl"
                                type="text"
                                placeholder="تلاش کریں... (Search)"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="flex-1 h-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground font-urdu dir-rtl text-right text-lg tracking-wide leading-loose"
                                style={{ wordSpacing: '4px' }}
                            />
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-muted/50 rounded-full transition-colors"
                            >
                                <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded border border-border">Esc</span>
                            </button>
                        </div>

                        {/* Search Results */}
                        <div className="max-h-[60vh] overflow-y-auto p-2">
                            {results.length === 0 && query && (
                                <div className="text-center py-12 text-muted-foreground font-urdu">
                                    کوئی نتائج نہیں ملے
                                </div>
                            )}

                            {results.length === 0 && !query && (
                                <div className="text-center py-12 text-muted-foreground font-urdu opacity-50">
                                    تلاش شروع کرنے کے لیے ٹائپ کریں...
                                </div>
                            )}

                            {results.map((doc, index) => (
                                <button
                                    key={doc.id}
                                    onClick={() => handleSelect(doc.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-colors group ${index === selectedIndex ? 'bg-primary/10' : 'hover:bg-muted/50'
                                        }`}
                                >
                                    <ChevronRight className={`w-4 h-4 text-muted-foreground ${index === selectedIndex ? 'text-primary' : ''}`} />
                                    <div className="flex-1 min-w-0">
                                        <h3 className={`font-urdu font-medium text-lg truncate ${index === selectedIndex ? 'text-primary' : 'text-foreground'}`}>
                                            {doc.title}
                                        </h3>
                                    </div>
                                    <FileText className="w-4 h-4 text-muted-foreground opacity-30" />
                                </button>
                            ))}
                        </div>

                        {/* Footer - Only show if there are results */}
                        {results.length > 0 && (
                            <div className="px-4 py-2 border-t border-border bg-muted/20 text-xs text-muted-foreground flex justify-between items-center">
                                <span className="font-mono">Use arrow keys to navigate</span>
                                <span className="font-mono">Enter to select</span>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
