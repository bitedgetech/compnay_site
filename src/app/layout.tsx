import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import CommandPalette from "@/components/command-palette";
import { DevModeProvider } from "@/context/dev-mode-provider";
import NewsletterPopup from "@/components/newsletter-popup";
import ScrollToTopButton from "@/components/scroll-to-top-button";
import MobileAppBanner from "@/components/mobile-app-banner";

export const metadata: Metadata = {
  title: "BitEdge Technologies",
  description: "We Build the Future of AI Tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          themes={["light", "dark", "system", "theme-diwali", "theme-eid", "theme-christmas"]}
        >
          <DevModeProvider>
            {children}
            <Toaster />
            <CommandPalette />
            <NewsletterPopup />
            <ScrollToTopButton />
            <MobileAppBanner />
          </DevModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
