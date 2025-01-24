import ar from "@/i18n/locales/ar.json";
import de from "@/i18n/locales/de.json";
import en from "@/i18n/locales/en.json";
import es from "@/i18n/locales/es.json";
import fr from "@/i18n/locales/fr.json";
import ja from "@/i18n/locales/ja.json";
import km from "@/i18n/locales/km.json";
import ko from "@/i18n/locales/ko.json";
import ru from "@/i18n/locales/ru.json";
import th from "@/i18n/locales/th.json";
import vi from "@/i18n/locales/vi.json";

const translations: Record<string, Record<string, any>> = {
    ar: ar,
    de: de,
    en: en,
    es: es,
    fr: fr,
    ja: ja,
    km: km,
    ko: ko,
    ru: ru,
    th: th,
    vi: vi,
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
