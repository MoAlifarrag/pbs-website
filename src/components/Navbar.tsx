"use client";

import Link from "next/link";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLocale } from "@/contexts/LocaleContext";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { t } = useLocale();

    const navLinks = [
        { name: t("nav.home"), href: "/" },
        { name: t("nav.about"), href: "/about" },
        { name: t("nav.services"), href: "/services" },
        { name: t("nav.projects"), href: "/projects" },
        { name: t("nav.contact"), href: "/contact" },
    ];

    return (
        <nav className="fixed w-full z-50 bg-pbs-navy/95 backdrop-blur-md border-b border-white/10 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo - Always on the left */}
                    <div className="flex-shrink-0 order-first">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="relative w-20 h-20 md:w-24 md:h-24">
                                <img src="/images/PBS LOGO.png" alt="PBS Logo" className="object-contain w-full h-full" />
                            </div>
                            <span className="font-bold text-xl tracking-wider">
                                <span className="text-pbs-red">Pro Build Smart</span>
                            </span>
                        </Link>
                    </div>
                    {/* Links - Always on the right */}
                    <div className="hidden md:flex items-center gap-4 order-last">
                        <div className="flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={clsx(
                                        "transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-widest",
                                        pathname === link.href ? "text-pbs-red font-bold" : "hover:text-pbs-red"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                        <LanguageSwitcher />
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-pbs-navy border-b border-white/10" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx(
                                    "block px-3 py-2 rounded-md text-base font-medium",
                                    pathname === link.href ? "text-pbs-red font-bold" : "hover:text-pbs-red"
                                )}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
