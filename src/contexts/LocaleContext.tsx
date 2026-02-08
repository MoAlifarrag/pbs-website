"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import enMessages from "../../messages/en.json";
import arMessages from "../../messages/ar.json";

type Locale = "en" | "ar";
type Messages = typeof enMessages;

interface LocaleContextType {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: string) => string;
    dir: "ltr" | "rtl";
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

const messages: Record<Locale, Messages> = {
    en: enMessages,
    ar: arMessages,
};

export function LocaleProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>("en");

    // Load locale from localStorage on mount
    useEffect(() => {
        const savedLocale = localStorage.getItem("locale") as Locale;
        if (savedLocale && (savedLocale === "en" || savedLocale === "ar")) {
            setLocaleState(savedLocale);
            document.documentElement.lang = savedLocale;
            document.documentElement.dir = savedLocale === "ar" ? "rtl" : "ltr";
        }
    }, []);

    const setLocale = (newLocale: Locale) => {
        setLocaleState(newLocale);
        localStorage.setItem("locale", newLocale);
        document.documentElement.lang = newLocale;
        document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
    };

    // Translation function with nested key support
    const t = (key: string): string => {
        const keys = key.split(".");
        let value: any = messages[locale];

        for (const k of keys) {
            if (value && typeof value === "object" && k in value) {
                value = value[k];
            } else {
                console.warn(`Translation key not found: ${key}`);
                return key;
            }
        }

        return typeof value === "string" ? value : key;
    };

    const dir = locale === "ar" ? "rtl" : "ltr";

    return (
        <LocaleContext.Provider value={{ locale, setLocale, t, dir }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error("useLocale must be used within LocaleProvider");
    }
    return context;
}
