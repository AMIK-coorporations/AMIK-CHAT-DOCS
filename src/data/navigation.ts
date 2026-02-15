import {
    BookOpen,
    MessageSquare,
    Image,
    Phone,
    Users,
    QrCode,
    Grid,
    MapPin,
    Settings,
    Shield,
    HelpCircle,
    AlertTriangle,
    Mail
} from 'lucide-react';

export const navigation = [
    { name: 'شروعات', href: '/getting-started', icon: BookOpen },
    { name: 'پیغام رسانی', href: '/messaging', icon: MessageSquare },
    { name: 'میڈیا شیئرنگ', href: '/media', icon: Image },
    { name: 'کالز', href: '/calls', icon: Phone },
    { name: 'رابطے', href: '/contacts', icon: Users },
    { name: 'کیو آر کوڈ', href: '/qr-code', icon: QrCode },
    { name: 'منی پروگرامز', href: '/mini-programs', icon: Grid },
    { name: 'مقام شیئرنگ', href: '/location', icon: MapPin },
    { name: 'ترتیبات', href: '/settings', icon: Settings },
    { name: 'سیکیورٹی', href: '/security', icon: Shield },
    { name: 'عام سوالات', href: '/faq', icon: HelpCircle },
    { name: 'مسائل کا حل', href: '/troubleshooting', icon: AlertTriangle },
    { name: 'رابطہ', href: '/contact', icon: Mail },
];
