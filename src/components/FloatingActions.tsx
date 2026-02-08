"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function FloatingActions() {
    const [isExpanded, setIsExpanded] = useState(false);

    const phoneNumber = "+966138941919";
    const whatsappNumber = "+966138941919";

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
            {/* WhatsApp Button */}
            <motion.a
                href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="group relative w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
            >
                <MessageCircle className="w-7 h-7 text-white" />

                {/* Tooltip */}
                <span className="absolute right-16 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    WhatsApp
                </span>

                {/* Pulse Animation */}
                <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></span>
            </motion.a>

            {/* Phone Button */}
            <motion.a
                href={`tel:${phoneNumber}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="group relative w-14 h-14 bg-gradient-to-br from-pbs-red to-red-700 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
            >
                <Phone className="w-7 h-7 text-white" />

                {/* Tooltip */}
                <span className="absolute right-16 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    Call Us
                </span>

                {/* Pulse Animation */}
                <span className="absolute inset-0 rounded-full bg-pbs-red animate-ping opacity-20"></span>
            </motion.a>
        </div>
    );
}
