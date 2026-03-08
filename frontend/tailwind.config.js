/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors';

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Professional Medical Color System
                primary: {
                    DEFAULT: '#1B5E20', // Primary Green
                    50: '#E8F5E9',
                    100: '#C8E6C9',
                    200: '#A5D6A7',
                    300: '#81C784',
                    400: '#66BB6A',
                    500: '#4CAF50',
                    600: '#43A047', // Accent
                    700: '#2E7D32', // Secondary Green
                    800: '#1B5E20', // Primary
                    900: '#1B5E20',
                },
                secondary: '#2E7D32',
                accent: '#43A047',
                surface: '#F4FBF6', // Background
                border: '#E6F2EA', // Borders
                warning: '#F9A825',
                danger: '#D32F2F',

                // Theme Overrides
                emerald: {
                    ...colors.emerald,
                    50: '#F4FBF6', // Force background to surface color usually
                    800: '#1B5E20',
                    900: '#0D3312',
                },
                // Remap standard colors to theme if needed, or keep for utility
                gray: colors.slate,
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(27, 94, 32, 0.08)',
                'card': '0 2px 8px -1px rgba(27, 94, 32, 0.05)',
            },
            borderRadius: {
                'xl': '16px',
            }
        },
    },
    plugins: [],
}
