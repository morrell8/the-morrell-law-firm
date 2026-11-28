import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        friz: ["var(--font-friz-quadrata)"],
        times: ["var(--font-times-new-roman)"],
        inter: ['Inter', 'sans-serif'],
      },
      screens: {
        'xxs': '371px',
        'xs': '395px',
        'sm': '641px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1400px',
        '2xl': '1536px',
        '3xl': '1762px',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        texture: `url('../public/images/light-texture.jpg')`,
        sunset: `url('../public/images/sunset-bg.jpg')`,
        sunset_mobile: `url('../public/images/sunset-mobile.jpg')`,
        header: `url('../public/images/header-bg.jpg')`,
        doctors: `url('../public/images/doctors.jpg')`,
        doctors_mobile: `url('../public/images/doctors-mobile.jpg')`,
        client: `url('../public/images/client.jpg')`,
        client_mobile: `url('../public/images/client-mobile.jpg')`,
        trial_lawyers: `url('../public/images/trial-lawyers.jpg')`,
        trial_mobile: `url('../public/images/trial-mobile.jpg')`,
        morell_stance: `url('../public/images/chris-morell-stance.png')`,
      },
    },
    keyframes: {
      show_slowly: {
        "0%": { opacity: "0" },
        "100%": { opacity: "1" },
      },
      bright_pulse: {
        "0%": { filter: "brightness(100%)" },
        "50%": { filter: "brightness(120%)" },
        "100%": { filter: "brightness(100%)" },
      },
    },
    animation: {
      show_slowly: "show_slowly 2s ease-in-out",
      show_slowly_10s: "show_slowly 10s ease-in-out",
      bright_pulse: "bright_pulse 2.5s ease-in-out infinite",
    },
  },
  plugins: [],
};
export default config;
