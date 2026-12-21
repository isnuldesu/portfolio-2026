import localFont from "next/font/local";

// General Sans carries UI and running text, Switzer sets headings and big
// numbers. There is no monospace: small labels use General Sans too, set
// apart by size and weight. Both come from Fontshare, are free for commercial
// use, and are self-hosted from public/fonts. Every root document (locale
// layout, not-found, dashboard) loads both.
export const generalSans = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "../../public/fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/general-sans-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
});

export const switzer = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    { path: "../../public/fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/switzer-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/switzer-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/switzer-700.woff2", weight: "700", style: "normal" },
  ],
});

export const fontVariables = `${generalSans.variable} ${switzer.variable}`;
