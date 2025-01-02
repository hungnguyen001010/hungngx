import { DEFAULT_LANG, LANG_COOKIE_NAME } from "@/common/constant";
import { cookies, headers } from "next/headers";
import { translateText } from "./translate-utils";

export function getLang(): string {
    const vLang = headers().get("X-VLang");
    if (vLang != null) {
        return vLang;
    }
    return cookies().get(LANG_COOKIE_NAME)?.value || DEFAULT_LANG;
}

export function useTranslate(key: string, def: string = ""): string {
    const lang = getLang();
    return translateText(key, lang, def);
}
