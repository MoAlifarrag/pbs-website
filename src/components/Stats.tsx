"use client";

import { motion } from "framer-motion";
import { Building2, Users, Trophy, Clock } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

export default function Stats() {
    const { t } = useLocale();

    const stats = [
        { id: 1, name: t("stats.experience"), value: "20+", icon: Clock },
        { id: 2, name: t("stats.projects"), value: "50+", icon: Building2 },
        { id: 3, name: t("stats.engineers"), value: "100+", icon: Users },
        { id: 4, name: t("stats.satisfaction"), value: "100%", icon: Trophy },
    ];

    return (
        <div className="bg-pbs-navy py-12 sm:py-16 border-t border-white/10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="mx-auto flex max-w-xs flex-col gap-y-4"
                        >
                            <div className="flex justify-center text-pbs-red">
                                <stat.icon size={32} />
                            </div>
                            <dt className="text-base leading-7 text-gray-400">{stat.name}</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                                {stat.value}
                            </dd>
                        </motion.div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
