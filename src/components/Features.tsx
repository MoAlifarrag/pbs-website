"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Ruler, Users2, HardHat, Clock } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

export default function Features() {
    const { t } = useLocale();

    const features = [
        {
            name: t("features.items.experience.title"),
            description: t("features.items.experience.description"),
            icon: Clock,
        },
        {
            name: t("features.items.technical.title"),
            description: t("features.items.technical.description"),
            icon: Ruler,
        },
        {
            name: t("features.items.execution.title"),
            description: t("features.items.execution.description"),
            icon: HardHat,
        },
        {
            name: t("features.items.management.title"),
            description: t("features.items.management.description"),
            icon: Zap,
        },
        {
            name: t("features.items.quality.title"),
            description: t("features.items.quality.description"),
            icon: ShieldCheck,
        },
        {
            name: t("features.items.client.title"),
            description: t("features.items.client.description"),
            icon: Users2,
        },
    ];

    return (
        <div className="bg-gradient-to-b from-gray-50 to-white py-24 sm:py-32 relative">
            {/* Decorative Separator */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pbs-red/30 to-transparent"></div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-pbs-red uppercase tracking-wide">{t("features.title")}</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        {t("features.subtitle")}
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        {t("features.description")}
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex flex-col"
                            >
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-pbs-navy">
                                        <feature.icon className="h-6 w-6 text-pbs-red" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
