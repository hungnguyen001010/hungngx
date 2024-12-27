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
import { LANG_COOKIE_NAME } from "@/common/constant";
import { SettingsProvider } from "@/providers/setting";
import { getWebsetting as getWebSettings } from "@/modules/globals/get-setting";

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
    title: "Việt nam",
    description: "Vietnam's official website",
    icons: {
        icon: "/favicon.ico",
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

    function getLang() {
        const vLang = headers().get("X-VLang");
        if (vLang != null) {
            return vLang;
        }
        return cookies().get(LANG_COOKIE_NAME)?.value || "vi";
    }

    const isMobile = checkIsMobile();
    const vLang = getLang();

    const settings = await getWebSettings();

    return (
        <html lang={vLang != "en" ? "vi" : "en"}>
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet" />
                <link rel="stylesheet" type="text/css" href="//cdn.jsdelivr.net/gh/kenwheeler/slick@1.8.1/slick/slick.css" />
                <link rel="stylesheet" type="text/css" href="//cdn.jsdelivr.net/gh/kenwheeler/slick@1.8.1/slick/slick-theme.css" />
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
