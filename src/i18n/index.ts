import i18n from "i18next";
import { initReactI18next } from "react-i18next";
// import LanguageDetector from "i18next-browser-languagedetector";
import enTranslation from "@/i18n/locales/en.json";
import viTranslation from "@/i18n/locales/vi.json";

i18n
    // .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            vi: { translation: viTranslation },
            en: { translation: enTranslation },
        },
        preload: ["en", "vi"],
        lng: "vi",
        fallbackLng: "vi",
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
    });

export default i18n;
