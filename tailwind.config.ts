import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        indigo: { DEFAULT: "#2D3292", deep: "#232778", soft: "#E9EAF6" },
        sky: { DEFAULT: "#6DD0F7", pale: "#EAF2F7" },
        sun: "#FEF100",
        ink: "#202638",
        paper: "#F7F9FC",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "76rem" },
      keyframes: {
        reveal: { from: { clipPath: "inset(0 0 100% 0)" }, to: { clipPath: "inset(0 0 0 0)" } },
        drift: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        settle: { from: { opacity: "0", transform: "translateY(10px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        reveal: "reveal 1.1s cubic-bezier(.2,.7,.1,1) both",
        drift: "drift 90s linear infinite",
        settle: "settle .8s .35s cubic-bezier(.2,.7,.1,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
