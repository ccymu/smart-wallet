const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                // 浅色主题颜色
                light: {
                    background: '#ffffff',
                    foreground: '#171717',
                    card: '#f8fafc',
                    'card-foreground': '#0f172a',
                    primary: '#3b82f6',
                    'primary-foreground': '#ffffff',
                    secondary: '#f1f5f9',
                    'secondary-foreground': '#0f172a',
                    muted: '#f8fafc',
                    'muted-foreground': '#64748b',
                    accent: '#f1f5f9',
                    'accent-foreground': '#0f172a',
                    destructive: '#ef4444',
                    'destructive-foreground': '#ffffff',
                    border: '#e2e8f0',
                    input: '#e2e8f0',
                    ring: '#3b82f6',
                },
                // 深色主题颜色
                dark: {
                    background: '#0f172a',
                    foreground: '#f8fafc',
                    card: '#1e293b',
                    'card-foreground': '#f8fafc',
                    primary: '#3b82f6',
                    'primary-foreground': '#ffffff',
                    secondary: '#334155',
                    'secondary-foreground': '#f8fafc',
                    muted: '#1e293b',
                    'muted-foreground': '#94a3b8',
                    accent: '#334155',
                    'accent-foreground': '#f8fafc',
                    destructive: '#dc2626',
                    'destructive-foreground': '#f8fafc',
                    border: '#334155',
                    input: '#334155',
                    ring: '#3b82f6',
                }
            },
            borderWidth: {
                hairline: hairlineWidth(),
            },
        },
    },
    plugins: [],
}