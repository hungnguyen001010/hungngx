import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/inter";
import "antd/dist/reset.css";
import "react-quill/dist/quill.snow.css";
import "swiper/css";
import "swiper/css/navigation";
import "./globals.css";
import ThemeProvider from "./ThemeProvider";
import { AuthProvider } from "@/providers/auth";
import { headers, cookies } from "next/headers";
import { DEFAULT_LANG, LANG_COOKIE_NAME, META_DATA } from "@/common/constant";
import { SettingsProvider } from "@/providers/setting";
import { getWebsetting as getWebSettings } from "@/modules/globals/get-setting";
import { getLang } from "@/utils/vlang";

const geistSans = localFont({
    src: "./fonts/GeistVF.woff",
    variable: "--font-geist-sans",
    weight: "100 900",
});
const geistMono = localFont({
    src: "./fonts/GeistMonoVF.woff",
    variable: "--font-geist-mono",
    weight: "100 900",
});

export const metadata: Metadata = {
    title: META_DATA.title,
    description: META_DATA.description,
    keywords: META_DATA.keywords,
    icons: {
        icon: META_DATA.icon,
    },
    openGraph: {
        title: META_DATA.title,
        description: META_DATA.description,
        images: META_DATA.icon,
    },
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const checkIsMobile = () => {
        let userAgent;
        if (typeof window === "undefined" || navigator == null) {
            userAgent = headers().get("user-agent");
        } else {
            userAgent = navigator.userAgent;
        }

        return Boolean(userAgent.match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i));
    };

    const isMobile = checkIsMobile();
    const vLang = getLang();

    const settings = await getWebSettings();

    return (
        <html lang={vLang != "" ? vLang : DEFAULT_LANG}>
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet" />
                <link rel="stylesheet" type="text/css" href="//cdn.jsdelivr.net/gh/kenwheeler/slick@1.8.1/slick/slick.css" />
                <link rel="stylesheet" type="text/css" href="//cdn.jsdelivr.net/gh/kenwheeler/slick@1.8.1/slick/slick-theme.css" />
                <link rel="stylesheet" type="text/css" href="/assets/css/viewer.css" />
                <script src="/assets/js/pdf.mjs" type="module"></script>
                <script src="/assets/js/viewer.mjs" type="module"></script>
            </head>
            <body className={`antialiased`}>
                <div></div>
                <ThemeProvider>
                    <AuthProvider isMobile={isMobile} vLang={vLang}>
                        <SettingsProvider settings={settings}>{children}</SettingsProvider>
                    </AuthProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
