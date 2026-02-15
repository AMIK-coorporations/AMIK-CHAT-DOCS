import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import type { DocSection } from '../data/docs';
import { navigation } from '../data/navigation';

interface DocsPageProps {
    title: string;
    sections: DocSection[];
}

export function DocsPage({ title, sections }: DocsPageProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto py-8 px-4"
        >
            <h1 className="text-3xl font-bold mb-8 text-primary">{title}</h1>

            <div className="space-y-12">
                {sections.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-24 bg-card/50 p-6 rounded-xl border border-border">
                        <h2 className="text-2xl font-bold mb-4 text-primary-text border-b border-border pb-2">
                            {section.title}
                        </h2>
                        {section.image && (
                            <div className="mb-6 rounded-lg overflow-hidden border border-border">
                                <img
                                    src={section.image}
                                    alt={section.title}
                                    className="w-full h-auto object-cover"
                                    loading="lazy"
                                />
                            </div>
                        )}
                        <div className="prose prose-invert prose-lg max-w-none font-urdu">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {section.content}
                            </ReactMarkdown>
                        </div>
                    </section>
                ))}
            </div>

            <Pagination />
        </motion.div>
    );
}

function Pagination() {
    const location = useLocation();
    const currentIndex = navigation.findIndex(item => item.href === location.pathname);

    if (currentIndex === -1) return null;

    const prev = navigation[currentIndex - 1];
    const next = navigation[currentIndex + 1];

    return (
        <div className="mt-12 flex flex-col sm:flex-row justify-between gap-4 border-t border-border pt-8">
            {next ? (
                <Link to={next.href} className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group text-right">
                    <div className="flex flex-col items-end">
                        <span className="text-xs text-secondary-text">اگلا صفحہ</span>
                        <span className="font-semibold">{next.name}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-colors">
                        <ChevronLeft size={16} />
                    </div>
                </Link>
            ) : <div />}

            {prev ? (
                <Link to={prev.href} className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-colors">
                        <ChevronRight size={16} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-secondary-text">پچھلا صفحہ</span>
                        <span className="font-semibold">{prev.name}</span>
                    </div>
                </Link>
            ) : <div />}
        </div>
    );
}
