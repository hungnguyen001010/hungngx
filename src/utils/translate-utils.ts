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
import id from "@/i18n/locales/id.json";
import pt from "@/i18n/locales/pt.json";
import hi from "@/i18n/locales/hi.json";
import ur from "@/i18n/locales/ur.json";
// import tr from "@/i18n/locales/tr.json";
// import bn from "@/i18n/locales/bn.json";
// import fa from "@/i18n/locales/fa.json";
// import pl from "@/i18n/locales/pl.json";
// import ms from "@/i18n/locales/ms.json";
// import uk from "@/i18n/locales/uk.json";
// import nl from "@/i18n/locales/nl.json";
// import ro from "@/i18n/locales/ro.json";
// import el from "@/i18n/locales/el.json";
// import hu from "@/i18n/locales/hu.json";
// import sv from "@/i18n/locales/sv.json";
// import cs from "@/i18n/locales/cs.json";
// import he from "@/i18n/locales/he.json";
// import no from "@/i18n/locales/no.json";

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
    id: id,
    pt: pt,
    hi: hi,
    ur: ur,
    // tr: tr,
    // bn: bn,
    // fa: fa,
    // pl: pl,
    // ms: ms,
    // uk: uk,
    // nl: nl,
    // ro: ro,
    // el: el,
    // hu: hu,
    // sv: sv,
    // cs: cs,
    // he: he,
    // no: no,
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
