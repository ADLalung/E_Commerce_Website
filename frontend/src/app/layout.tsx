import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Load the Inter font for a clean, modern sans-serif look
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Premium Store | E-Commerce",
    description: "An integrated B2B and customer e-commerce platform",
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode; }> ) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased min-h-screen flex flex-col`}>
                {children}
            </body>
        </html>
    );
}