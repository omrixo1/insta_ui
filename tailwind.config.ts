import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ig: {
          bg: "#000000",
          panel: "#121212",
          input: "#262626",
          border: "#363636",
          link: "#0095f6",
          "link-visited": "#a8a8a8",
          "button-blue": "#0095f6",
          "button-blue-disabled": "#1877f2",
          "fb-blue": "#385898",
        },
      },
    },
  },
  plugins: [],
};
export default config;
