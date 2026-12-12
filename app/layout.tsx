import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Varun Sayana's Portfolio",
  description: "Built by Varun Sayana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>

          <div className="min-h-screen bg-background text-foreground">

            {children}

          </div>

        </ThemeProvider>
      </body>
    </html>
  );
}
