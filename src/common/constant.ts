export const TOKEN_COOKIE_NAME = "vietnam-token";
export const LANG_COOKIE_NAME = "vLang";
export const DEFAULT_LANG = 'vi';

export const META_DATA = {
    title: 'Vietnam.vn - Nền tảng quảng bá Việt Nam',
    description: "Vietnam.vn - Nền tảng quảng bá Việt Nam, tin tức chính thức về Việt Nam, chính sách đối ngoại của Đảng và Nhà nước với các nước trong khu vực và trên thế giới. Cung cấp các thông tin chính thức về các hoạt động sự kiện văn hóa, du lịch, thể thao, điểm đến hấp dẫn nhất của Việt Nam.",
    keywords: "Vietnam.vn, Việt Nam, Thông tin đối ngoại, Thông tin chính thức về Việt Nam, quảng bá Việt Nam, Thông tin du lịch Việt Nam, sự kiện nổi bật Việt Nam",
    icon: 'https://vrviet.vn/favicon.ico'
};

export const PUBLIC_DOMAIN = process.env.NEXT_PUBLIC_PUBLIC_DOMAIN || "https://vrviet.vn";

export const PUBLIC_DOMAIN_WEB: string = process.env.NEXT_PUBLIC_PUBLIC_DOMAIN || "https://vrviet.vn";

export const PUBLIC_DOMAIN_BASE = process.env.PUBLIC_DOMAIN_BASE || "vrviet.vn";

export const PUBLIC_DOMAIN_ID = process.env.PUBLIC_DOMAIN_ID || "https://id.vrviet.vn";

export const PUBLIC_DOMAIN_HAPPY = process.env.PUBLIC_DOMAIN_HAPPY || "https://happy.vrviet.vn";

export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.vrviet.vn";

export const API_VERSION = process.env.NEXT_PUBLIC_API_PREFIX_VERSION || "api";

export const API_LOGIN = process.env.API_LOGIN || "https://api.vrviet.vn";

export const S3_URL = process.env.S3_URL || "https://vrviet.vn/vietnam";

export const MAP_WEB_DOMAIN = {
    VIETNAM: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/",
    },
    HAPPY: {
        domain: PUBLIC_DOMAIN_HAPPY,
        path: "/happy-vietnam"
    },
    ID: {
        domain: PUBLIC_DOMAIN_ID,
        path: "/"
    },
    S3: {
        domain: S3_URL,
        path: "/"
    },
    //
    POST: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/"
    },
    CATEGORY: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/category"
    },
    AUTHOR: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/authors"
    },
    TAG: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/tag"
    },
    EVENTS: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/events"
    },
    ORGANIZATION: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/organization"
    },
    FIGURE: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "figure"
    },
    DESTINATION: {
        domain: PUBLIC_DOMAIN_WEB,
        path: "/destination"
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
        domain: PUBLIC_DOMAIN_HAPPY,
        path: "/happy-vietnam/contest-entry-detail",
    },

} as const;
