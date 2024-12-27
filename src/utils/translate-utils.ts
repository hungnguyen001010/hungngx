import viTranslation from "@/i18n/locales/vi.json";
import enTranslation from "@/i18n/locales/en.json";

const translations: Record<string, Record<string, any>> = {
    vi: viTranslation,
    en: enTranslation,
};
const getNestedValue = (obj: Record<string, any>, path: string): string => {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
};

export const translateText = (key: string, lang: string, def: string = ""): string => {
    if (!key) {
        return "";
    }
    const dictory = translations[lang];
    if (!dictory) {
        return "";
    }

    const value = getNestedValue(dictory, key);

    return value || def || key;
};
