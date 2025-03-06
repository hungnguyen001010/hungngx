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
import { DEFAULT_LANG, LANG_COOKIE_NAME, MAP_WEB_DOMAIN, META_DATA, NEXT_PUBLIC_CDN_STATIC, NEXT_PUBLIC_S3_URL } from "@/common/constant";
import { SettingsProvider } from "@/providers/setting";
import { getAllsetting, getWebsetting as getWebSettings } from "@/modules/globals/get-setting";
import { getLang } from "@/utils/vlang";
import { getS3URL } from "@/utils/url-utils";
import { setLocale } from "@/utils/dayutils";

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
        try {
            let userAgent;
            if (typeof window === "undefined" || navigator == null) {
                userAgent = headers().get("user-agent");
            } else {
                userAgent = navigator.userAgent;
            }

            return Boolean(userAgent?.match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i));
        } catch (ex) {
            return false;
        }
    };

    const isMobile = checkIsMobile();
    const vLang = getLang();
    setLocale(vLang);

    const settings = await getAllsetting();

    const GA_TRACKING_ID = "UA-168378997-1";

    const timeRequest = new Date();

    return (
        <html lang={vLang != "" ? vLang : DEFAULT_LANG}>
            <head>
                <link rel="dns-prefetch" href="https://www.facebook.com" />
                <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
                <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
                <link rel="dns-prefetch" href={NEXT_PUBLIC_S3_URL} />
                {NEXT_PUBLIC_CDN_STATIC && <link rel="dns-prefetch" href={NEXT_PUBLIC_CDN_STATIC} />}

                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet" />
                <link rel="stylesheet" type="text/css" href="//cdn.jsdelivr.net/gh/kenwheeler/slick@1.8.1/slick/slick.css" />
                <link rel="stylesheet" type="text/css" href="//cdn.jsdelivr.net/gh/kenwheeler/slick@1.8.1/slick/slick-theme.css" />
                <meta name="robots" content="index,follow,noarchive" />

                <meta property="og:locale" content={vLang != "" && vLang != "vi" ? vLang : "vi_VN"} />
                <meta property="og:time" content={timeRequest.toISOString()} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "http://schema.org",
                            "@type": "Organization",
                            name: META_DATA.title,
                            url: "/",
                            logo: META_DATA.icon,
                        }),
                    }}
                />

                <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`} />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', '${GA_TRACKING_ID}', {
                            page_path: window.location.pathname,
                        });
                        `,
                    }}
                />

                <script
                    type="text/javascript"
                    dangerouslySetInnerHTML={{
                        __html: `
                        (function(c,l,a,r,i,t,y){
                            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                        })(window, document, "clarity", "script", "qf6rmcke8o");
                        `,
                    }}
                />

            </head>
            <body className={`antialiased`}>
                <div></div>
                <ThemeProvider>
                    <SettingsProvider settings={settings}>
                        <AuthProvider isMobile={isMobile} vLang={vLang}>
                            {children}
                        </AuthProvider>
                    </SettingsProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
