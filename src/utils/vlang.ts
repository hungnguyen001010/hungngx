import { LANG_COOKIE_NAME } from "@/common/constant";
import { cookies } from "next/headers";
import { translateText } from "./translate-utils";

export function getLang(): string {
    return cookies().get(LANG_COOKIE_NAME)?.value || "";
}

export function useTranslate(key: string, def: string = ""): string {
    const lang = getLang();
    return translateText(key, lang, def);
}
