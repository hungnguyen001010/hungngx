"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "@/app/interfaces/types";
import { AuthContext } from "./types";
import { isMobile as isMobileDetect } from "react-device-detect";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchProfileAsync } from "@/action/userSlice";
import { useSelector } from "react-redux";
import LoadingData from "@/components/LoadingData";
import LoadingPage from "@/components/LoadingPage";

const Context = createContext({} as AuthContext);

export const AuthProvider: React.FC<{
  children: React.ReactNode;
  isMobile: boolean;
  vLang: string
}> = ({ children, isMobile, vLang }) => {
  const [mobile, setMobile] = useState<boolean>(isMobileDetect || isMobile);
  const [lang, setLang] = useState<string>(vLang || 'vi');
  const dispatch = useAppDispatch();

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
    const vnToken = localStorage.getItem('vietnam-token') || '';
    dispatch(fetchProfileAsync({ token: vnToken + "" })).then((action) => {

      if (fetchProfileAsync.fulfilled.match(action)) {
        if (action.payload.status == 'notfound') {
          localStorage.removeItem('vietnam-token');
        }
      }
    });
  }, [dispatch]);

  const profile = useSelector((state: RootState) => state.user.profile);
  const status = useSelector((state: RootState) => state.user.status);


  return (
    <Context.Provider
      value={{
        profile: profile,
        statusUser: status,
        isMobile: mobile,
        lang: lang,
        setLang,
      }}
    >
      {(status == 'init' || status == 'loading') && <LoadingPage />}
      {children}
    </Context.Provider>
  );
};

type UseAuth<T = User> = () => AuthContext; // eslint-disable-line no-unused-vars

export const useAuth: UseAuth = () => useContext(Context);
