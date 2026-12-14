import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";
import SiteNav from "@/components/site-nav";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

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
      <body className={inter.variable}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>

          <div className="flex min-h-screen flex-col bg-background text-foreground">

            <SiteNav />
            {children}
            <Footer />

          </div>

        </ThemeProvider>
      </body>
    </html>
  );
}
