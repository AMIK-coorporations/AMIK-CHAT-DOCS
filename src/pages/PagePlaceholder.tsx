import { useLocation } from 'react-router-dom';

export function PagePlaceholder() {
    const location = useLocation();
    const title = location.pathname.split('/').filter(Boolean).pop() || 'Page';

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                <span className="text-3xl">🚧</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 text-primary-text capitalize">{title.replace('-', ' ')}</h2>
            <p className="text-secondary-text max-w-md">
                یہ صفحہ ابھی تعمیر کے مراحل میں ہے۔ براہ کرم بعد میں دوبارہ چیک کریں۔
            </p>
        </div>
    );
}
