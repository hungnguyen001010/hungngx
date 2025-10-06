import {
    NEXT_PUBLIC_API_LOGIN,
    NEXT_PUBLIC_DOMAIN_ID,
    NEXT_PUBLIC_DOMAIN_HAPPY,
    PUBLIC_DOMAIN_WEB,
    NEXT_PUBLIC_S3_URL,
    NEXT_PUBLIC_CDN_STATIC,
    NEXT_PUBLIC_S3_HAPPY_URL,
    NEXT_PUBLIC_VPHOTO_URL,
    NEXT_PUBLIC_S3_BUCKET,
} from "@/common/constant";

export function decodeTitle(title?: string): string {
    return title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function getS3URL(url?: string, WH?: string): string {
    if (!url) {
        return "";
    }

    if (url.startsWith("http://103.168.58.210:9010/vietnam")) {
        return url.replace("http://103.168.58.210:9010/vietnam", NEXT_PUBLIC_S3_URL);
    }

    if (url.startsWith("https://www.vietnam.vn/wp-content/")) {
        return url.replace("https://www.vietnam.vn/wp-content/", "https://cdn.vietnam.vn/wp-content/");
    }

    const match = url.match(/<iframe.*?src=["']([^"']+)["']/);
    if (match) {
        return match[1]; // Trả về giá trị của srcgi r
    }

    if (url.startsWith("https://vstatic.vrviet.vn/") && NEXT_PUBLIC_VPHOTO_URL && WH) {
        return url.replace("https://vstatic.vrviet.vn/", NEXT_PUBLIC_VPHOTO_URL + "/thumb/" + WH + "/");
    }

    if (url.startsWith("https://vstatic.vietnam.vn/") && NEXT_PUBLIC_VPHOTO_URL && WH) {
        return url.replace("https://vstatic.vietnam.vn/", NEXT_PUBLIC_VPHOTO_URL + "/thumb/" + WH + "/");
    }

    if (url.startsWith("happy/")) {
        if (NEXT_PUBLIC_VPHOTO_URL && NEXT_PUBLIC_S3_BUCKET && WH) {
            return NEXT_PUBLIC_VPHOTO_URL + "/thumb/" + WH + "/" + NEXT_PUBLIC_S3_BUCKET + "/" + url;
        }
        return url.replace("happy/", NEXT_PUBLIC_S3_HAPPY_URL + "/happy/");
    }
    if (url.startsWith("happy_tmp/")) {
        if (NEXT_PUBLIC_VPHOTO_URL && NEXT_PUBLIC_S3_BUCKET && WH) {
            return NEXT_PUBLIC_VPHOTO_URL + "/thumb/" + WH + "/" + NEXT_PUBLIC_S3_BUCKET + "/" + url;
        }
        return url.replace("happy_tmp/", NEXT_PUBLIC_S3_HAPPY_URL + "/happy_tmp/");
    }
    if (url.startsWith("http")) {
        return url;
    }
    if (NEXT_PUBLIC_VPHOTO_URL && NEXT_PUBLIC_S3_BUCKET && WH) {
        return NEXT_PUBLIC_VPHOTO_URL + "/thumb/" + WH + "/" + NEXT_PUBLIC_S3_BUCKET + "/" + url;
    }
    if (url.startsWith("/")) {
        return NEXT_PUBLIC_S3_URL + "" + url;
    }
    return NEXT_PUBLIC_S3_URL + "/" + url;
}

export function isLinkS3URL(url?: string): boolean {
    if (!url || url.length <= 0) {
        return false;
    }
    return url.startsWith(NEXT_PUBLIC_S3_URL);
}

export function isLinkS3HappyURL(url?: string): boolean {
    if (!url || url.length <= 0) {
        return false;
    }
    return url.startsWith(NEXT_PUBLIC_S3_HAPPY_URL);
}

export function getLinkStatic(slug: string) {
    if (slug?.startsWith("http://") || slug?.startsWith("https://")) {
        return slug;
    }
    if (!slug?.startsWith("/")) {
        slug = "/" + slug;
    }
    if (process.env.NODE_ENV == "development") {
        return slug;
    }
    const baseUrl = NEXT_PUBLIC_CDN_STATIC || PUBLIC_DOMAIN_WEB;
    return `${baseUrl}${slug}`;
}

export function getHappyStatic(slug: string) {
    if (slug?.startsWith("http://") || slug?.startsWith("https://")) {
        return slug;
    }
    if (!slug?.startsWith("/")) {
        slug = "/" + slug;
    }
    if (process.env.NODE_ENV == "development") {
        return slug;
    }
    const baseUrl = NEXT_PUBLIC_CDN_STATIC || NEXT_PUBLIC_DOMAIN_HAPPY;
    return `${baseUrl}${slug}`;
}

export function getLinkHappyByLang(slug: string, lang: string = "vi") {
    if (slug?.startsWith("http://") || slug?.startsWith("https://")) {
        return slug;
    }
    if (!slug?.startsWith("/")) {
        slug = "/" + slug;
    }
    const baseUrl = NEXT_PUBLIC_DOMAIN_HAPPY;
    if (!lang || lang == "vi") {
        return `${baseUrl}${slug}`;
    }
    return `${baseUrl}/${lang}${slug}`;
}

export function getLinkByLang(slug: string, lang: string = "vi") {
    if (slug?.startsWith("http://") || slug?.startsWith("https://")) {
        return slug;
    }
    if (!slug?.startsWith("/")) {
        slug = "/" + slug;
    }
    const baseUrl = PUBLIC_DOMAIN_WEB;
    if (!lang || lang == "vi") {
        return `${baseUrl}${slug}`;
    }
    return `${baseUrl}/${lang}${slug}`;
}

export function getLoginURL(callback: string = ""): string {
    let url = `${NEXT_PUBLIC_DOMAIN_ID}/login`;
    if (callback) {
        url = url + `?callback=${encodeURIComponent(callback)}`;
    }
    return url;
}

export function getHomeVietnam(): string {
    if (window.location.origin.startsWith("http://103.")) {
        return window.location.origin + "/";
    }
    return PUBLIC_DOMAIN_WEB + "/";
}

export function getLinkProfileVietnam(): string {
    if (window.location.origin.startsWith("http://103.")) {
        return origin + "/profile";
    }
    return PUBLIC_DOMAIN_WEB + "/profile";
}

export function getLinkLoginGoogle(callback?: string): string {
    return `${NEXT_PUBLIC_API_LOGIN}/login/google?callback=${encodeURIComponent(callback)}`;
}

export function getLinkTag(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/tag/${slug}`;
}

export function getLinkPost(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/${slug}`;
}

export function getLinkAuthor(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/authors/${slug}`;
}

export function getLinkOrganization(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/organization/${slug}`;
}

export function getLinkVietnamPage(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/${slug}`;
}

export function getLinkEvents(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/events/${slug}`;
}

export function getLinkSearch(text: string): string {
    return `${PUBLIC_DOMAIN_WEB}/search?text=${text}`;
}

export function getLinkDestination(slug: string): string {
    return `${PUBLIC_DOMAIN_WEB}/destination/${slug}`;
}

export function getLinkHpvnVote(): string {
    if (window.location.origin.startsWith("http://103.")) {
        return window.location.origin + `/happy-vietnam/vote`;
    }
    return `${NEXT_PUBLIC_DOMAIN_HAPPY}/vote`;
}

export function getLinkHpvnEnry(type: string): string {
    if (window.location.origin.startsWith("http://103.")) {
        return window.location.origin + `/happy-vietnam/contest-entry/${type}`;
    }
    return `${NEXT_PUBLIC_DOMAIN_HAPPY}/contest-entry/${type}`;
}

export function getLinkSubmissionDetail(submissionId?: string, lang?: string): string {
    if (!submissionId) {
        return "";
    }
    if (window.location.origin.startsWith("http://103.")) {
        if (lang && lang != "vi") {
            return window.location.origin + `/${lang}/happy-vietnam/contest-entry-detail/${submissionId}`;
        }
        return window.location.origin + `/happy-vietnam/contest-entry-detail/${submissionId}`;
    }
    if (window.location.pathname.startsWith("/happy-nghean")) {
        return window.location.origin + `/happy-nghean/contest-entry-detail/${submissionId}`;
    }

    if (lang && lang != "vi") {
        return `${NEXT_PUBLIC_DOMAIN_HAPPY}/${lang}/contest-entry-detail/${submissionId}`;
    }

    return `${NEXT_PUBLIC_DOMAIN_HAPPY}/contest-entry-detail/${submissionId}`;
}

export function getLinkSubmissionDetailServer(submissionId?: string, lang?: string): string {
    if (!submissionId) {
        return "";
    }
    if (lang && lang != "vi") {
        return `${NEXT_PUBLIC_DOMAIN_HAPPY}/${lang}/happy-vietnam/contest-entry-detail/${submissionId}`;
    }
    return `${NEXT_PUBLIC_DOMAIN_HAPPY}/happy-vietnam/contest-entry-detail/${submissionId}`;
}

export function getLinkDetail(slug: string, type: string): string {
    if (type == "SUBMISSION") {
        return getLinkSubmissionDetail(slug);
    }
    if (type == "EVENT") {
        return getLinkEvents(slug);
    }
    return getLinkPost(slug);
}
