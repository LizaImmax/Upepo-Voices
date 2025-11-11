'use client';

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NewsletterPopup from "@/components/shared/NewsletterPopup";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <Header />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <NewsletterPopup />
    </ThemeProvider>
  );
}
