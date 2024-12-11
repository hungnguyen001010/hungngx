import { TOKEN_COOKIE_NAME } from "@/common/constant";
import { cookies } from "next/headers";
import { getMe } from "./get-me";

export async function getToken() {
  return cookies().get(TOKEN_COOKIE_NAME)?.value || '';
}

export const getSession = async () => {
  const token = await getToken();
  // if (!token) {
  //   return {};
  // }

  const user = await getMe(token);
  if (user == null) {
    return {};
  }

  return { token: '', user: user.user };
};
