import type { Metadata } from "next";

import { ThemeProvider } from "@/components/ui/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskBoard & Annotate",
  description: "Kanban task management and image annotation in one workspace.",
};

const NO_FLASH_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('tb_theme');
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    var theme = stored || (prefersLight ? 'light' : 'dark');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
      </head>
      <body className="font-body min-h-screen bg-surface text-ink">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
