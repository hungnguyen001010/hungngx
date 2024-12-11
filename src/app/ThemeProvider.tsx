'use client';

import React from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { StyleProvider, createCache, extractStyle } from '@ant-design/cssinjs';
import { ConfigProvider } from 'antd';
import { Provider as ReduxStoreProvider } from 'react-redux';
import { store, history } from '@/store/store';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [cache] = React.useState(() => createCache()); // gets antd cached styles
    const styleInserted = React.useRef(false);
    const isServer = typeof window === 'undefined';

    // innsert cache style on the server
    useServerInsertedHTML(() => {
        if (styleInserted.current || !isServer) {
            return null;
        }
        styleInserted.current = true;
        return (<style id="antd" dangerouslySetInnerHTML={{ __html: extractStyle(cache, true) }}></style>
        )
    });

    if (store == null) {
        return (
            <ConfigProvider theme={{ hashed: false }}>
                <StyleProvider cache={cache} hashPriority="high">{children}</StyleProvider>
            </ConfigProvider>
        )
    }

    return (
        <ConfigProvider theme={{ hashed: false }}>
            {/* <ReduxStoreProvider store={store}> */}
            <StyleProvider cache={cache} hashPriority="high">{children}</StyleProvider>
            {/* </ReduxStoreProvider> */}
        </ConfigProvider>
    )
}