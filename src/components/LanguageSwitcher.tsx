"use client";

import { Globe } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";

export default function LanguageSwitcher() {
    const { locale, setLocale } = useLocale();
    const [isOpen, setIsOpen] = useState(false);

    const languages = [
        { code: "en" as const, label: "English", flag: "🇬🇧" },
        { code: "ar" as const, label: "العربية", flag: "🇸🇦" },
    ];

    const handleLanguageChange = (lang: "en" | "ar") => {
        setLocale(lang);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
            >
                <Globe size={20} className="text-white" />
                <span className="text-white font-medium hidden md:inline">
                    {languages.find(l => l.code === locale)?.flag}
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 z-50"
                    >
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => handleLanguageChange(lang.code)}
                                className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${locale === lang.code ? "bg-pbs-navy/5 text-pbs-red font-semibold" : "text-gray-700"
                                    }`}
                            >
                                <span className="text-xl">{lang.flag}</span>
                                <span>{lang.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
