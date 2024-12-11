import { LANG_COOKIE_NAME } from "@/common/constant";
import { cookies } from "next/dist/client/components/headers";

export async function getLangClient() {
    // return cookies().get(LANG_COOKIE_NAME)?.value || '';
    return '';
}
