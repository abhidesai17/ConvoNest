import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "ChatSync — Real-Time Chat",
    description:
        "A production-ready real-time chat application built with Next.js, Convex, and Clerk.",
    keywords: ["chat", "real-time", "messaging", "nextjs", "convex"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <body className="font-sans antialiased bg-slate-950 text-slate-100 min-h-screen">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
