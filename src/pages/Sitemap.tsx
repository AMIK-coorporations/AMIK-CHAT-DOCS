import { Link } from 'react-router-dom';
import {
    Home, Video, PlayCircle, MessageSquare, Image, Phone,
    Users, QrCode, Grid, MapPin, Settings, User,
    ShieldCheck, HelpCircle, AlertTriangle, Mail,
    FileText, Shield
} from 'lucide-react';

const sitemapLinks = [
    { path: '/', label: 'ہوم', icon: Home },
    { path: '/videos', label: 'ویڈیوز', icon: Video },
    { path: '/getting-started', label: 'شروع کرنا', icon: PlayCircle },
    { path: '/messaging', label: 'پیغام رسانی', icon: MessageSquare },
    { path: '/media', label: 'میڈیا شیئرنگ', icon: Image },
    { path: '/calls', label: 'کالز', icon: Phone },
    { path: '/contacts', label: 'رابطے', icon: Users },
    { path: '/qr-code', label: 'کیو آر کوڈ', icon: QrCode },
    { path: '/mini-programs', label: 'منی پروگرامز', icon: Grid },
    { path: '/location', label: 'مقام شیئرنگ', icon: MapPin },
    { path: '/settings', label: 'ترتیبات', icon: Settings },
    { path: '/profile', label: 'پروفائل', icon: User },
    { path: '/security', label: 'سیکیورٹی', icon: ShieldCheck },
    { path: '/faq', label: 'عام سوالات', icon: HelpCircle },
    { path: '/troubleshooting', label: 'مسائل کا حل', icon: AlertTriangle },
    { path: '/contact', label: 'رابطہ', icon: Mail },
    { path: '/privacy-policy', label: 'پرائیویسی پالیسی', icon: FileText },
    { path: '/terms-of-services', label: 'شرائط و ضوابط', icon: Shield },
];

export function Sitemap() {
    return (
        <div className="max-w-4xl mx-auto py-8 px-4 animate-fade-in">
            <div className="mb-10 text-right">
                <h1 className="text-3xl font-bold text-primary-text mb-4">سائٹ میپ</h1>
                <p className="text-secondary-text">تمام دستیاب دستاویزات کی فہرست</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sitemapLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                    >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <link.icon className="w-5 h-5" />
                        </div>
                        <span className="text-lg font-medium text-primary-text">{link.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
