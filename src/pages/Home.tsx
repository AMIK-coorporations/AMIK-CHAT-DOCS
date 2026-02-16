import { BookOpen, Video, HelpCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Home() {
    const quickAccess = [
        { name: 'شروعات کی گائیڈ', href: '/getting-started', icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-400/10' },
        { name: 'ویڈیو ٹیوٹوریلز', href: '/videos', icon: Video, color: 'text-red-400', bg: 'bg-red-400/10' },
        { name: 'عام سوالات', href: '/faq', icon: HelpCircle, color: 'text-green-400', bg: 'bg-green-400/10' },
        { name: 'مسائل کا حل', href: '/troubleshooting', icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    ];

    const popularTopics = [
        { name: 'پیغام کیسے بھیجیں؟', href: '/messaging' }, // was /messaging/send-message
        { name: 'کال کیسے کریں؟', href: '/calls' }, // was /calls/voice-call
        { name: 'رابطے کیسے شامل کریں؟', href: '/contacts' }, // was /contacts/add-contact
        { name: 'کیو آر کوڈ کیسے استعمال کریں؟', href: '/qr-code' }, // was /qr-code/scan
        { name: 'فائلیں کیسے شیئر کریں؟', href: '/media' }, // was /media/files
        { name: 'پروفائل کیسے بنائیں؟', href: '/getting-started' }, // was /getting-started/profile
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
        >
            {/* Welcome Section */}
            <section className="text-center py-8">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent leading-[1.8] py-2">
                    اے ایم آئی کے چیٹ کے دستاویزات 
                </h1>
                <p className="text-xl text-secondary-text max-w-2xl mx-auto">
                    یہاں آپ کو اے ایم آئی کے چیٹ استعمال کرنے کے لیے تمام ضروری معلومات اور گائیڈز ملیں گی۔
                </p>
            </section>

            {/* Quick Access Cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickAccess.map((item) => (
                    <Link
                        key={item.href}
                        to={item.href}
                        className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group"
                    >
                        <div className={`w-12 h-12 rounded-lg ${item.bg} ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <item.icon size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-primary-text mb-2">{item.name}</h3>
                        <div className="flex items-center text-sm text-secondary-text group-hover:text-primary transition-colors">
                            <span>ابھی دیکھیں</span>
                            <ArrowRight size={16} className="mr-1 transform rotate-180" /> {/* RTL arrow fix? No, Lucid ArrowRight points right. In RTL it points Left? Wait. */}
                            {/* If direction is LTR, ArrowRight points Right. Text "Abhi Dekhein" -> Arrow. In Urdu reading, it feels natural? */}
                            {/* Actually in Urdu UI, "See Now" usually has arrow pointing left <--- if RTL. */}
                            {/* But PRD says "Urdu (LTR)". So text flows Left to Right. */}
                            {/* So ArrowRight is correct -> */}
                        </div>
                    </Link>
                ))}
            </section>

            {/* Popular Topics */}
            <section>
                <h2 className="text-2xl font-bold mb-6 text-primary-text">مقبول موضوعات</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {popularTopics.map((topic) => (
                        <Link
                            key={topic.href}
                            to={topic.href}
                            className="flex items-center p-4 bg-card rounded-lg border border-border hover:bg-white/5 transition-colors group"
                        >
                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center ml-3 group-hover:bg-primary group-hover:text-white transition-colors">
                                <BookOpen size={16} />
                            </div>
                            <span className="text-primary-text group-hover:text-primary transition-colors">{topic.name}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </motion.div>
    );
}
