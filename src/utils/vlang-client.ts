import { DEFAULT_LANG, LANG_COOKIE_NAME } from "@/common/constant";
import Cookies from "js-cookie";

export function getLangClient() {
    return Cookies.get(LANG_COOKIE_NAME) || DEFAULT_LANG;
}
