import { SiteLoader } from "../components/site-loader";
import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

export const metadata: Metadata = {
  title: "رایدر | فروشگاه دوچرخه",
  description: "فروشگاه دوچرخهٔ رایدر",
};

const initializeTheme = `
  try {
    const saved = localStorage.getItem("rider-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
  } catch {}
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body>
        {children}
        <SiteLoader />
        <noscript><style>{".rider-loader { display: none; }"}</style></noscript>
      </body>
    </html>
  );
}
