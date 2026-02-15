import { Play } from 'lucide-react';
import { videos } from '../data/videos';

export function Videos() {
    return (
        <div className="max-w-6xl mx-auto py-8 px-4 animate-fade-in">
            <h1 className="text-3xl font-bold mb-8 text-primary">ویڈیو ٹیوٹوریلز</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                    <div key={video.id} className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all group cursor-pointer hover:-translate-y-1">
                        <div className="relative aspect-video bg-black/50">
                            <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-primary/90 text-background flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                                    <Play size={20} fill="currentColor" className="ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                                {video.duration}
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-primary-text group-hover:text-primary transition-colors">{video.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
