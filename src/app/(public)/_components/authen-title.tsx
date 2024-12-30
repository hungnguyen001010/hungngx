import React from "react";
import ButtonLogin from "@/components/client/common/button-login";
import { getSession } from "@/modules/auth/get-session";
import { UserInfo } from "./userinfo";
import ButtonLink from "@/components/client/common/btn-link";
import { getLoginURL } from "@/utils/url-utils";

export default async function AuthenTitle() {
    const session = await getSession();
    if (session == null || session.user == null) {
        return (
            <ButtonLink className="bg-[#1A2672]" href={getLoginURL()}>
                Đăng nhập
            </ButtonLink>
        );
    }
    return <UserInfo user={session.user} />;
}
