"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { useLocale } from "@/contexts/LocaleContext";

export default function Contact() {
  const { t } = useLocale();

  return (
    <main className="min-h-screen pt-20 bg-slate-50">
      <PageHeader
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-pbs-navy mb-6">{t("contact.getInTouch")}</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-pbs-navy/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-pbs-red" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t("contact.address")}</h3>
                      <p className="text-gray-600 mt-1">
                        King Faisal Rd., Ar Rakah Al Janubiyah Dist.<br />
                        Al Khobar, Saudi Arabia<br />
                        P.O BOX: 1861 Khobar 31952 K.S.A
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-pbs-navy/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-pbs-red" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t("contact.phone")}</h3>
                      <p className="text-gray-600 mt-1">+966 13 894 1919</p>
                      <p className="text-gray-600">Fax: +966 13 896 5511</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-pbs-navy/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-pbs-red" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t("contact.email")}</h3>
                      <a href="mailto:info@smart-const.com" className="text-blue-600 hover:underline mt-1 block">
                        info@smart-const.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-pbs-navy/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-pbs-red" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{t("contact.hours")}</h3>
                      <ul className="text-gray-600 mt-1 text-sm space-y-1">
                        <li>Saturday - Wednesday: 8:00am - 5:00pm</li>
                        <li>Thursday: 8:00am - 1:00pm</li>
                        <li>Friday: Closed</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-pbs-red"
            >
              <h2 className="text-2xl font-bold text-pbs-navy mb-6">{t("contact.sendMessage")}</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t("contact.form.name")}</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pbs-red focus:border-transparent outline-none transition-all" placeholder={t("contact.form.namePlaceholder")} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t("contact.form.email")}</label>
                    <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pbs-red focus:border-transparent outline-none transition-all" placeholder={t("contact.form.emailPlaceholder")} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t("contact.form.subject")}</label>
                  <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pbs-red focus:border-transparent outline-none transition-all" placeholder={t("contact.form.subjectPlaceholder")} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t("contact.form.message")}</label>
                  <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pbs-red focus:border-transparent outline-none transition-all" placeholder={t("contact.form.messagePlaceholder")}></textarea>
                </div>
                <button type="button" className="w-full bg-pbs-red text-white font-bold py-3 rounded-lg hover:bg-red-700 transition-colors">
                  {t("contact.form.send")}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
