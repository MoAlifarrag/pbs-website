"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

export default function Hero() {
    const { t } = useLocale();

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-pbs-navy">
            {/* Background Image / Overlay - Placeholder for now, using gradient */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-pbs-navy/90 to-pbs-navy/60 z-10" />
                {/* We will replace this with a real image later if available, for now a dark placeholder */}
                <div className="w-full h-full bg-[url('/images/hero.png')] bg-cover bg-center opacity-50" />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8 flex justify-center"
                >
                    <img src="/images/PBS LOGO.png" alt="PBS Logo" className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-2xl" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
                        {t("hero.title")} <br />
                        <span className="text-pbs-red">{t("hero.subtitle")}</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-6 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
                >
                    {t("hero.description")}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        href="/projects"
                        className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-sm text-white bg-pbs-red hover:bg-red-700 transition-colors duration-300"
                    >
                        {t("hero.viewProjects")}
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center px-8 py-4 border border-white text-base font-medium rounded-sm text-white hover:bg-white/10 transition-colors duration-300"
                    >
                        {t("hero.contactUs")} <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1.5 h-1.5 bg-pbs-red rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}
