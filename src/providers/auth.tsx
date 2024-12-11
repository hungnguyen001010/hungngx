"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "@/app/interfaces/types";
import { AuthContext } from "./types";
import { isMobile as isMobileDetect } from "react-device-detect";

const Context = createContext({} as AuthContext);

export const AuthProvider: React.FC<{
  children: React.ReactNode;
  isMobile: boolean;
  vLang: string
}> = ({ children, isMobile, vLang }) => {
  const [user, setUser] = useState<User | null>();
  const [mobile, setMobile] = useState<boolean>(isMobileDetect || isMobile);
  const [lang, setLang] = useState<string>(vLang || 'vi');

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

  return (
    <Context.Provider
      value={{
        user,
        isMobile: mobile,
        lang: lang,
        setLang,
        setUser,
      }}
    >
      {children}
    </Context.Provider>
  );
};

type UseAuth<T = User> = () => AuthContext; // eslint-disable-line no-unused-vars

export const useAuth: UseAuth = () => useContext(Context);
