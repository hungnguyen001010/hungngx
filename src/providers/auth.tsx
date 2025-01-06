"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { User } from "@/app/interfaces/types";
import { AuthContext } from "./types";
import { isMobile as isMobileDetect } from "react-device-detect";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchProfileAsync } from "@/action/userSlice";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { popupLoginSubmission, popupShareLink } from "@/action/popupModalSlice";
import { translateText } from "@/utils/translate-utils";
import { LANG_COOKIE_NAME } from "@/common/constant";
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
    const useRedirectPermisson = useCallback(
        (url: string, internalUrl?: string) => {
            if (!url) {
                url = window?.location?.href || "/";
            }
            if (!profile || !profile.displayName) {
                dispatch(popupLoginSubmission({ open: true, link: url }));
            } else {
                if (internalUrl) {
                    router.push(internalUrl);
                } else {
                    window.open(url, "_self");
                }
            }
        },
        [profile, router, dispatch],
    );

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
            }}
        >
            {children}
        </Context.Provider>
    );
};

type UseAuth<T = User> = () => AuthContext; // eslint-disable-line no-unused-vars

export const useAuth: UseAuth = () => useContext(Context);
