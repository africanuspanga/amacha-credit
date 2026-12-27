import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { ChatProvider, ChatWidget } from "@/components/chat";

const font = Instrument_Sans({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  title: { default: "Amacha Credit: loans up to TZS 250,000,000 in 24 hours", template: "%s | Amacha Credit" },
  description: "Salary, Mipango, Pensioner and Corporate loans across Tanzania. 3.5% a month on the reducing balance, licensed by the Bank of Tanzania.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#eb632b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <ChatProvider>
          <main id="main">{children}</main>
          <Footer />
          <ChatWidget />
        </ChatProvider>
      </body>
    </html>
  );
}
