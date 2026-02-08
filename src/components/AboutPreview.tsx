"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useLocale } from "@/contexts/LocaleContext";

export default function AboutPreview() {
    const { t } = useLocale();
    return (
        <section className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden relative">
            {/* Decorative Separator */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pbs-navy/20 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-pbs-red font-semibold tracking-wide uppercase mb-3">{t("about.title")}</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-pbs-navy mb-6">
                            {t("about.subtitle")}
                        </h3>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            {t("about.description")}
                        </p>

                        <ul className="space-y-4 mb-8">
                            {[
                                t("about.features.experience"),
                                t("about.features.quality"),
                                t("about.features.partnership"),
                                t("about.features.portfolio")
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-pbs-red flex-shrink-0" />
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 text-pbs-navy font-bold border-b-2 border-pbs-red hover:text-pbs-red transition-colors pb-1"
                        >
                            {t("about.learnMore")} <ArrowRight size={20} />
                        </Link>
                    </motion.div>

                    {/* Image Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                            {/* Use a placeholder or one of the existing images */}
                            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                                {/* Using the Hero image as requested */}
                                <img src="/images/hero.png" alt="PBS Construction Site" className="object-cover w-full h-full hover:scale-105 transition-transform duration-700" />
                            </div>
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pbs-gray rounded-full -z-10 blur-3xl opacity-50" />
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-pbs-red/10 rounded-full -z-10 blur-3xl" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
