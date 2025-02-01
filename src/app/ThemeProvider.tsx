"use client";

import React from "react";
import { useServerInsertedHTML } from "next/navigation";
import { StyleProvider, createCache, extractStyle } from "@ant-design/cssinjs";
import { ConfigProvider } from "antd";
import { Provider as ReduxStoreProvider } from "react-redux";
import { store } from "@/store/store";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [cache] = React.useState(() => createCache()); // gets antd cached styles
    const styleInserted = React.useRef(false);
    const isServer = typeof window === "undefined";

    // innsert cache style on the server
    useServerInsertedHTML(() => {
        if (styleInserted.current || !isServer) {
            return null;
        }
        styleInserted.current = true;
        return <style id="antd" dangerouslySetInnerHTML={{ __html: extractStyle(cache, true) }}></style>;
    });

    return (
        <ConfigProvider
            theme={{
                hashed: false,
                token: {
                    colorPrimary: "#1e3a8a",
                    colorPrimaryBg: "#DBEAFE",
                },
            }}
        >
            <ReduxStoreProvider store={store}>
                <StyleProvider cache={cache} hashPriority="high">
                    {children}
                </StyleProvider>
            </ReduxStoreProvider>
        </ConfigProvider>
    );
}
