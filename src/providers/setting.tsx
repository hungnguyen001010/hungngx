'use client'

// context/SettingsContext.tsx
import React, { createContext, useContext } from 'react';

const SettingsContext = createContext<any>(null);

export const SettingsProvider = ({ settings, children }: { settings: any; children: React.ReactNode }) => {
    return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => useContext(SettingsContext);