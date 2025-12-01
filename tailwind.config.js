/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'oecd-blue': '#003366',
                'oecd-light-blue': '#0066CC',
                'oecd-dark-blue': '#002244',
                'publicpolicy-blue': '#003366',
                'publicpolicy-dark-blue': '#002244',
                'publicpolicy-light-blue': '#0066CC',
            },
        },
    },
    plugins: [],
}
