"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backgroundImage?: string;
}

export default function PageHeader({ title, subtitle, backgroundImage = "/images/hero.png" }: PageHeaderProps) {
    const titleParts = title.split(" ");
    const lastWord = titleParts.pop();
    const firstPart = titleParts.join(" ");

    return (
        <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-pbs-navy">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-pbs-navy/80 z-10" />
                <div
                    className="w-full h-full bg-cover bg-center opacity-60"
                    style={{ backgroundImage: `url('${backgroundImage}')` }}
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-4"
                >
                    {firstPart} <span className="text-pbs-red">{lastWord}</span>
                </motion.h1>
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    );
}
