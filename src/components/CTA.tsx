"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-20 bg-pbs-navy relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Ready to Build Your Vision?
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                        From industrial complexes to commercial landmarks, we deliver excellence in every project. Let's discuss how we can help you achieve your goals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-sm text-white bg-pbs-red hover:bg-white hover:text-pbs-navy transition-colors duration-300 shadow-xl"
                        >
                            Contact Us Today <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                        <Link
                            href="/projects"
                            className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-lg font-bold rounded-sm text-white hover:bg-white/10 transition-colors duration-300"
                        >
                            View Our Portfolio
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
