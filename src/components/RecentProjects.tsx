"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

const projects = [
    {
        title: "Colonial Chemical Factory",
        category: "Industrial",
        image: "/images/Colonial-Chemical-Factory.png",
    },
    {
        title: "Mowasat Jubail Health Center",
        category: "Healthcare",
        image: "/images/Mowasat-Jubail-Health-Center.png",
    },
    {
        title: "Arabian Drilling Company",
        category: "Commercial",
        image: "/images/Arabian-Drilling-Company.png",
    },
];

export default function RecentProjects() {
    const { t } = useLocale();
    return (
        <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative">
            {/* Decorative Separator */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pbs-navy/20 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <h2 className="text-pbs-red font-semibold tracking-wide uppercase mb-3">{t("projects.title")}</h2>
                        <h3 className="text-4xl font-bold text-pbs-red">{t("projects.subtitle")}</h3>
                    </div>
                    <Link
                        href="/projects"
                        className="hidden md:inline-flex items-center justify-center px-6 py-3 border border-pbs-red text-pbs-red font-medium rounded-sm hover:bg-pbs-red hover:text-white transition-colors duration-300 mt-4 md:mt-0"
                    >
                        {t("projects.viewAll")} <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group relative overflow-hidden rounded-xl shadow-lg aspect-[4/3] cursor-pointer"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-pbs-navy/90 via-pbs-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                <span className="text-pbs-red font-bold text-sm mb-1 uppercase tracking-wider">{project.category}</span>
                                <h4 className="text-white text-xl font-bold">{project.title}</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link
                        href="/projects"
                        className="inline-flex items-center justify-center px-6 py-3 border border-pbs-red text-pbs-red font-medium rounded-sm hover:bg-pbs-red hover:text-white transition-colors duration-300"
                    >
                        View All Projects <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
