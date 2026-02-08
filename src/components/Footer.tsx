"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

export default function Footer() {
    const { t } = useLocale();
    return (
        <footer className="bg-pbs-navy text-white border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold tracking-wider">
                            PBS <span className="text-pbs-red">.</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {t("footer.description")}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-pbs-red">{t("footer.quickLinks")}</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/about" className="hover:text-white transition-colors">{t("nav.about")}</Link></li>
                            <li><Link href="/services" className="hover:text-white transition-colors">{t("nav.services")}</Link></li>
                            <li><Link href="/projects" className="hover:text-white transition-colors">{t("nav.projects")}</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">{t("nav.contact")}</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-pbs-red">{t("footer.contact")}</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-pbs-red mt-1 flex-shrink-0" />
                                <span>{t("footer.address")}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-pbs-red flex-shrink-0" />
                                <span>+966 13 894 1919</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-pbs-red flex-shrink-0" />
                                <span>info@smart-const.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / Social */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-pbs-red">{t("footer.follow")}</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} PBS (Pro Build Smart). {t("footer.rights")}</p>
                </div>
            </div>
        </footer>
    );
}
