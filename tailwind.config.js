import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        fontFamily: {
            sans: ['"Noto Nastaliq Urdu"', '"Jameel Noori Nastaleeq"', 'serif'],
        },
        extend: {
            colors: {
                background: "#020617",
                card: "#0F172A",
                border: "#1E293B",
                primary: "#22D3EE",
                "primary-text": "#F8FAFC",
                "secondary-text": "#94A3B8",
                success: "#10B981",
                warning: "#F59E0B",
                error: "#EF4444",
            },
            fontFamily: {
                urdu: ['"Noto Nastaliq Urdu"', '"Jameel Noori Nastaleeq"', 'serif'],
            },
            typography: (theme) => ({
                DEFAULT: {
                    css: {
                        color: theme('colors.secondary-text'),
                        h1: { color: theme('colors.primary-text') },
                        h2: { color: theme('colors.primary-text') },
                        h3: { color: theme('colors.primary-text') },
                        strong: { color: theme('colors.primary-text') },
                        a: { color: theme('colors.primary') },
                        li: { color: theme('colors.secondary-text') },
                        blockquote: { borderLeftColor: theme('colors.primary'), color: theme('colors.secondary-text') },
                    },
                },
            }),
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        }
    },
    plugins: [
        typography,
    ],
}
