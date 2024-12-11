import { LANG_COOKIE_NAME } from "@/common/constant";
import { cookies } from "next/headers";

export async function getLang() {
    return cookies().get(LANG_COOKIE_NAME)?.value || '';
}
