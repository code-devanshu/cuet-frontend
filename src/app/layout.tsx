import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    // metadataBase is required for all relative OG/Twitter image URLs
    // and for canonical URLs to resolve correctly.
    metadataBase: new URL("https://cuet-frontend.vercel.app"),
    title: {
        default: "CUET Score Calculator 2025 – Free Instant OMR Scoring",
        template: "%s | CUET Score Calculator",
    },
    description:
        "Upload your CUET UG 2025 OMR response PDF and subject-wise answer key HTML files to instantly calculate your score. Free, accurate, no sign-up needed.",
    authors: [{ name: "CUET Score Calculator" }],
    creator: "CUET Score Calculator",
    publisher: "CUET Score Calculator",
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${geistSans.variable} antialiased`}>
                <Header />
                {children}
                <Footer />
                <Toaster richColors position="top-center" />
            </body>
        </html>
    );
}
