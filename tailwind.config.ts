import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#080B12", panel: "#111824", mint: "#8FF0CB" } } }, plugins: [] };
export default config;
