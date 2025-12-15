/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        gersy: ["Gersy", "sans-serif"],
        noto: ["Noto Sans", "sans-serif"],
        dmSans: ["DM Sans", "sans-serif"],
        playfair: ["Playfair Display", "sans-serif"],
        gersy: ["gersy", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      boxShadow: {
        custom: "0px 0px 15.5px 0px rgba(0, 0, 0, 0.05)",
        custom2: "0px 26px 50px 0px rgba(255, 0, 66, 0.30)",
        custom3: "0px 6px 11px 0px #FF004221",
      },
      screens: {
        verySmallBreak: "400px",
        customBreackPoint950: "950px",
        customBreakPoint: "1200px", // Add a custom breakpoint at 1200px
        customBreakPoint1600: "1600px",
      },
    },
  },
  plugins: [],
};
