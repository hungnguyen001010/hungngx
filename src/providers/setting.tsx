"use client";

import { ISetting } from "@/models/websetting";
// context/SettingsContext.tsx
import React, { createContext, useContext } from "react";
import { SettingContext } from "./types";

const SettingsContext = createContext({} as SettingContext);

export const SettingsProvider = ({ settings, children }: { settings: ISetting; children: React.ReactNode }) => {
    return (
        <SettingsContext.Provider
            value={{
                setting: settings?.["web-setting"],
                footer: settings?.footer,
                menu: settings?.menu,
                sidebar: settings?.sidebar,
                partnerLogo: settings?.["partner-logo"],
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => useContext(SettingsContext);
