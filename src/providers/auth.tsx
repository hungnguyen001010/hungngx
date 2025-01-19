"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { User } from "@/app/interfaces/types";
import { AuthContext, TargetOpen, WebDomainType } from "./types";
import { isMobile as isMobileDetect } from "react-device-detect";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchProfileAsync } from "@/action/userSlice";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { popupLoginSubmission, popupShareLink } from "@/action/popupModalSlice";
import { translateText } from "@/utils/translate-utils";
import { LANG_COOKIE_NAME, MAP_WEB_DOMAIN, PUBLIC_DOMAIN_HAPPY, PUBLIC_DOMAIN_ID, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import Cookies from "js-cookie";

const Context = createContext({} as AuthContext);

export const AuthProvider: React.FC<{
    children: React.ReactNode;
    isMobile: boolean;
    vLang: string;
}> = ({ children, isMobile, vLang }) => {
    const [mobile, setMobile] = useState<boolean>(isMobileDetect || isMobile);
    const [lang, setLang] = useState<string>(vLang || "vi");
    const dispatch = useAppDispatch();
    const router = useRouter();

    function handleWindowSizeChange() {
        if (typeof window === "undefined") {
            return;
        }
        setMobile(window.innerWidth <= 768);
    }
    useEffect(() => {
        window.addEventListener("resize", handleWindowSizeChange);
        return () => {
            if (typeof window === "undefined") {
                return;
            }
            window.removeEventListener("resize", handleWindowSizeChange);
        };
    }, []);

    useEffect(() => {
        if (typeof window !== "undefined" && document != null) {
            Cookies.set(LANG_COOKIE_NAME, lang);
        }
    }, [lang]);

    useEffect(() => {
        const vnToken = localStorage.getItem("vietnam-token") || "";
        dispatch(fetchProfileAsync({ token: vnToken + "" })).then(action => {
            if (fetchProfileAsync.fulfilled.match(action)) {
                if (action.payload.status == "notfound") {
                    localStorage.removeItem("vietnam-token");
                }
            }
        });
    }, [dispatch]);

    const profile = useSelector((state: RootState) => state.user.profile);
    const status = useSelector((state: RootState) => state.user.status);

    const useTranslate = useCallback(
        (key: string, def: string = "") => {
            return translateText(key, lang, def);
        },
        [lang],
    );

    const useActionPermisson = useCallback(
        (url: string, callback?: () => any) => {
            if (!url) {
                url = window?.location?.href || "/";
            }
            if (!profile || !profile.displayName) {
                dispatch(popupLoginSubmission({ open: true, link: url }));
            } else {
                if (callback) {
                    dispatch(callback());
                }
            }
        },
        [profile, dispatch],
    );

    const usePopupShareLink = useCallback(
        (url: string, hashtag?: string[]) => {
            if (!url) {
                return;
            }
            dispatch(popupShareLink({ open: true, link: url, hashtag: hashtag }));
        },
        [dispatch],
    );

    const getLink = useCallback(
        (type: WebDomainType, url: string) => {
            if (url.startsWith("http://") || url.startsWith("https://")) {
                return url;
            } else {
                if (!url) {
                    url = "";
                }
                if (typeof window !== "undefined" && window.location.hostname.endsWith(".vn")) {
                    if (!url?.startsWith("?") && !url?.startsWith("/")) {
                        url = "/" + url;
                    }
                    if (lang != "vi") {
                        return type.domain + "/" + lang + type.path + url;
                    }
                    return type.domain + type.path + url;
                } else {
                    if (!url?.startsWith("?") && !url?.startsWith("/")) {
                        url = "/" + url;
                    }
                    if (type.domain == MAP_WEB_DOMAIN.HAPPY.domain) {
                        if (lang != "vi") {
                            return "/" + lang + "/happy-vietnam" + url;
                        }
                        return "/happy-vietnam" + url;
                    }
                    if (lang != "vi") {
                        return "/" + lang + type.path + url;
                    }
                    return type.path + url;
                }
            }
        },
        [lang],
    );

    const useOpen = useCallback(
        (type: WebDomainType, url: string, target: TargetOpen = "_self") => {
            const newNew = getLink(type, url);
            if (typeof window !== "undefined" && (target == "_blank" || target == "_self")) {
                window.open(newNew, target);
            } else {
                router.push(newNew);
            }
        },
        [lang, router, getLink],
    );

    const gotoHome = useCallback(
        (target: TargetOpen = "_self") => {
            useOpen(MAP_WEB_DOMAIN.VIETNAM, "", target);
        },
        [useOpen],
    );

    const gotoHappy = useCallback(
        (target: TargetOpen = "_self") => {
            useOpen(MAP_WEB_DOMAIN.HAPPY, "", target);
        },
        [useOpen],
    );

    const gotoLogin = useCallback(
        (target: TargetOpen = "_self") => {
            useOpen(MAP_WEB_DOMAIN.ID, "", target);
        },
        [useOpen],
    );

    const useRedirectPermisson = useCallback(
        (type: WebDomainType, url: string, target: TargetOpen = "_self") => {
            if (!url) {
                url = window?.location?.href || "/";
            }
            if (!profile || !profile.displayName) {
                const newNew = getLink(type, url);
                dispatch(popupLoginSubmission({ open: true, link: newNew }));
            } else {
                useOpen(type, url, target);
            }
        },
        [profile, useOpen],
    );
    return (
        <Context.Provider
            value={{
                profile: profile,
                statusUser: status,
                isMobile: mobile,
                isLogin: profile && profile.displayName ? true : false,
                lang: lang,
                setLang,
                t: useTranslate,
                useRedirectPermisson: useRedirectPermisson,
                useActionPermisson: useActionPermisson,
                usePopupShareLink: usePopupShareLink,
                getLink: getLink,
                useOpen: useOpen,
                gotoHome: gotoHome,
                gotoHappy: gotoHappy,
                gotoLogin: gotoLogin,
            }}
        >
            {children}
        </Context.Provider>
    );
};

type UseAuth<T = User> = () => AuthContext; // eslint-disable-line no-unused-vars

export const useAuth: UseAuth = () => useContext(Context);
