"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Award, Users, HardHat, Clock, ShieldCheck, Briefcase, Hammer, Trophy } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useLocale } from "@/contexts/LocaleContext";

export default function About() {
  const { t } = useLocale();

  const strengths = [
    { text: t("aboutPage.whyPBS.strengths.experience"), icon: Clock },
    { text: t("aboutPage.whyPBS.strengths.capability"), icon: Award },
    { text: t("aboutPage.whyPBS.strengths.execution"), icon: HardHat },
    { text: t("aboutPage.whyPBS.strengths.management"), icon: Briefcase },
    { text: t("aboutPage.whyPBS.strengths.quality"), icon: ShieldCheck },
    { text: t("aboutPage.whyPBS.strengths.client"), icon: Users },
  ];

  return (
    <main className="min-h-screen pt-20 bg-slate-50">
      <PageHeader
        title={t("aboutPage.title")}
        subtitle={t("aboutPage.subtitle")}
      />

      {/* Overview Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative">
        {/* Decorative Separator */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pbs-navy/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-pbs-navy mb-6">{t("aboutPage.overview.title")}</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-pbs-navy">PBS (Pro Build Smart)</strong> {t("aboutPage.overview.intro")}
                </p>
                <p>
                  {t("aboutPage.overview.experience")}
                </p>
                <p>
                  {t("aboutPage.overview.approach")}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] flex items-center justify-center p-12"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="relative w-full h-full"
              >
                <img
                  src="/images/PBS LOGO.png"
                  alt="PBS Logo"
                  className="object-contain w-full h-full drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* Decorative Wave Separator */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pbs-red/30 to-transparent"></div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-pbs-red rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pbs-navy rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-pbs-navy mb-6">{t("aboutPage.whyPBS.title")}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t("aboutPage.whyPBS.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {strengths.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-pbs-navy border border-pbs-navy hover:border-pbs-red hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pbs-red to-red-700 flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <item.icon size={28} />
                </div>
                <p className="text-lg font-medium text-white group-hover:text-pbs-red transition-colors duration-300">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
