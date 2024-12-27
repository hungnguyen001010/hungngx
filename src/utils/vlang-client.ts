import { LANG_COOKIE_NAME } from "@/common/constant";
import Cookies from "js-cookie";

export async function getLangClient() {
    return Cookies.get(LANG_COOKIE_NAME) || "vi";
}
