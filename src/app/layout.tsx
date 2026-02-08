import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import './globals.css'
import { clsx } from "clsx";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import FloatingActions from "@/components/FloatingActions";
import { LocaleProvider } from "@/contexts/LocaleContext";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

export const metadata: Metadata = {
    title: 'PBS - Pro Build Smart',
    description: 'Pro Build Smart - Strategic Partnership for High-Quality Construction',
    icons: {
        icon: '/images/PBS LOGO.png',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={clsx(inter.variable, montserrat.variable, "font-sans bg-slate-50")}>
                <LocaleProvider>
                    <Preloader />
                    <Navbar />
                    <FloatingActions />
                    {children}
                    <Footer />
                </LocaleProvider>
            </body>
        </html>
    )
}
