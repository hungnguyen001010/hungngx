import { Data } from "@react-google-maps/api";

export const TOKEN_COOKIE_NAME = "vietnam-token";
export const LANG_COOKIE_NAME = "vLang";
export const DEFAULT_LANG = "vi";
export const DEFAULT_REVALIDATE = 300;

export const LANGE_SUPPORT = [
    "vi",
    "en",
    "ar",
    "de",
    "es",
    "fr",
    "ja",
    "km",
    "ko",
    "ru",
    "th",
    "id",
    "pt",
    "hi",
    "ur",
    // "tr",
    // "bn",
    // "fa",
    // "pl",
    // "ms",
    // "uk",
    // "nl",
    // "ro",
    // "el",
    // "hu",
    // "sv",
    // "cs",
    // "he",
    // "no",
];

export const PUBLIC_DOMAIN = process.env.NEXT_PUBLIC_WEB_DOMAIN || "https://www.vietnam.vn";

export const PUBLIC_DOMAIN_WEB: string = process.env.NEXT_PUBLIC_WEB_DOMAIN || "https://www.vietnam.vn";

export const PUBLIC_DOMAIN_BASE = process.env.NEXT_PUBLIC_DOMAIN_BASE || "www.vietnam.vn";

export const NEXT_PUBLIC_DOMAIN_ID = process.env.NEXT_PUBLIC_DOMAIN_ID || "https://id.vietnam.vn";

export const NEXT_PUBLIC_DOMAIN_HAPPY = process.env.NEXT_PUBLIC_DOMAIN_HAPPY || "https://happy.vietnam.vn";

export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6Le9s2grAAAAABvPKEPHur2lBdbS2Tmtj5U3MyKj";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.vietnam.vn";

export const API_ACTION_URL = process.env.NEXT_PUBLIC_API_ACTION_URL || "https://api.vietnam.vn";

export const API_VERSION = process.env.NEXT_PUBLIC_API_PREFIX_VERSION || "api";

export const NEXT_PUBLIC_API_LOGIN = process.env.NEXT_PUBLIC_API_LOGIN || "https://api.vietnam.vn";

export const NEXT_PUBLIC_S3_URL = process.env.NEXT_PUBLIC_S3_URL || "https://vstatic.vietnam.vn/vietnam";

export const NEXT_PUBLIC_S3_HAPPY_URL = process.env.NEXT_PUBLIC_S3_HAPPY_URL || NEXT_PUBLIC_S3_URL;

export const NEXT_PUBLIC_S3_BUCKET = process.env.NEXT_PUBLIC_S3_BUCKET || "vietnam";

export const NEXT_PUBLIC_VPHOTO_URL = process.env.NEXT_PUBLIC_VPHOTO_URL || "https://vphoto.vietnam.vn";

export const NEXT_PUBLIC_CDN_STATIC = process.env.NEXT_PUBLIC_CDN_STATIC || "";

export const PUBLIC_DOMAIN_FOREIGN = process.env.NEXT_PUBLIC_DOMAIN_FOREIGN || "https://thongtin.vietnam.vn";

export const META_DATA = {
    siteName: "vietnam.vn",
    title: "Vietnam.vn - Nền tảng quảng bá Việt Nam",
    description:
        "Vietnam.vn - Nền tảng quảng bá Việt Nam, tin tức chính thức về Việt Nam, chính sách đối ngoại của Đảng và Nhà nước với các nước trong khu vực và trên thế giới. Cung cấp các thông tin chính thức về các hoạt động sự kiện văn hóa, du lịch, thể thao, điểm đến hấp dẫn nhất của Việt Nam.",
    keywords:
        "Vietnam.vn, Việt Nam, Thông tin đối ngoại, Thông tin chính thức về Việt Nam, quảng bá Việt Nam, Thông tin du lịch Việt Nam, sự kiện nổi bật Việt Nam",
    icon: (NEXT_PUBLIC_CDN_STATIC || PUBLIC_DOMAIN_WEB) + "/assets/images/favicon.ico",
};

export const MAP_WEB_DOMAIN = {
    VIETNAM: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "",
    },
    HAPPY: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-vietnam",
    },
    NGHEAN: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-nghean",
    },
    DAKLAK: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-daklak",
    },
    TAYNINH: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-tayninh",
    },
    FEST: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "",
    },
    FOREIGN: {
        domain: PUBLIC_DOMAIN_FOREIGN,
        path: "",
    },
    ID: {
        domain: NEXT_PUBLIC_DOMAIN_ID,
        path: "",
    },
    S3: {
        domain: NEXT_PUBLIC_S3_URL,
        path: "",
    },
    //
    POST: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "",
    },
    CATEGORY: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/category",
    },
    AUTHOR: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/authors",
    },
    TAG: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/tag",
    },
    EVENTS: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/events",
    },
    ORGANIZATION: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/organization",
    },
    FIGURE: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/figure",
    },
    DESTINATION: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/destination",
    },
    PROFILE: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/profile",
    },
    SEARCH: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/search",
    },
    IMAGES: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/images",
    },
    SUBMISSION: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-vietnam/contest-entry-detail",
    },
    SUBMISSION_NGHEAN: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-nghean/contest-entry-detail",
    },
    SUBMISSION_DAKLAK: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-daklak/contest-entry-detail",
    },
    SUBMISSION_TAYNINH: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-tayninh/contest-entry-detail",
    },
    HAPPY_NEW: {
        domain: NEXT_PUBLIC_DOMAIN_HAPPY,
        path: "/happy-vietnam/news",
    },
    LOGIN: {
        domain: NEXT_PUBLIC_DOMAIN_ID,
        path: "/login",
    },
    DATA: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/data",
    },
    CONTACT: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/contact-us",
    },
} as const;
