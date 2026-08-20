/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    corePlugins: {
        preflight: false,
    },
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#fef2f2',
                    100: '#fde6e3',
                    200: '#fbcfc9',
                    300: '#f7aca2',
                    400: '#f07a6b',
                    500: '#e2503d',
                    600: '#c93a29',
                    700: '#a82e20',
                    800: '#8b2a20',
                    900: '#742820',
                },
                accent: {
                    50: '#fff8eb',
                    400: '#f7b955',
                    500: '#f5a623',
                    600: '#d98a0f',
                },
                ink: {
                    700: '#2b2b3c',
                    800: '#1f1f2e',
                    900: '#161622',
                },
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                soft: '0 4px 24px rgba(0,0,0,0.06)',
                card: '0 2px 12px rgba(0,0,0,0.05)',
            },
        },
    },
    plugins: [],
}
