"use client";

import { motion } from "framer-motion";
import {
  Hammer, Factory, Wrench, Ruler, Truck, HardHat
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useLocale } from "@/contexts/LocaleContext";

export default function Services() {
  const { t } = useLocale();

  const services = [
    {
      title: t("servicesPage.items.contracting.title"),
      description: t("servicesPage.items.contracting.description"),
      icon: Hammer,
    },
    {
      title: t("servicesPage.items.industrial.title"),
      description: t("servicesPage.items.industrial.description"),
      icon: Factory,
    },
    {
      title: t("servicesPage.items.residential.title"),
      description: t("servicesPage.items.residential.description"),
      icon: Ruler,
    },
    {
      title: t("servicesPage.items.healthcare.title"),
      description: t("servicesPage.items.healthcare.description"),
      icon: Wrench,
    },
    {
      title: t("servicesPage.items.management.title"),
      description: t("servicesPage.items.management.description"),
      icon: HardHat,
    },
    {
      title: t("servicesPage.items.design.title"),
      description: t("servicesPage.items.design.description"),
      icon: Truck,
    },
    {
      title: t("servicesPage.items.turnkey.title"),
      description: t("servicesPage.items.turnkey.description"),
      icon: Ruler,
    },
  ];

  return (
    <main className="min-h-screen pt-20 bg-slate-50">
      <PageHeader
        title={t("servicesPage.title")}
        subtitle={t("servicesPage.subtitle")}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group border border-gray-100"
              >
                <div className="w-14 h-14 bg-pbs-navy rounded-lg flex items-center justify-center mb-6 group-hover:bg-pbs-red transition-colors">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pbs-royal transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main >
  );
}
