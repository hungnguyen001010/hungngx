import { DEFAULT_LANG, PUBLIC_DOMAIN, PUBLIC_DOMAIN_ID, S3_URL } from "@/common/constant";
import { getLangClient } from "./vlang-client";

export function getS3URL(url?: string): string {
    if (!url) {
        return "";
    }
    if (url.startsWith("http://103.168.58.210:9010/vietnam")) {
        return url.replace("http://103.168.58.210:9010/vietnam", S3_URL);
    }
    if (url.startsWith("happy/")) {
        return url.replace("happy/", S3_URL + "/happy/");
    }
    if (url.startsWith("http")) {
        return url;
    }
    return S3_URL + "" + url;
}

export function getLinkVietnam(slug: string) {
    if (slug?.startsWith("http://") || slug?.startsWith("https://")) {
        return slug;
    }
    const lang = getLangClient();
    if (!slug?.startsWith("/")) {
        slug = slug + "/"
    }
    if (lang && lang != DEFAULT_LANG) {
        slug = "/" + lang + slug
    }
    const baseUrl = 'https://vrviet.vn';
    return `${baseUrl}${slug}`;
}

export function getLoginURL(callback: string = ""): string {
    let url = `${PUBLIC_DOMAIN_ID}/login`;
    if (callback) {
        url = url + `?callback=${encodeURIComponent(callback)}`;
    }
    return url;
}



export function getLinkByLang(lang: string): string {
    if (!lang || lang == "vi") {
        return `https://vrviet.vn/`;
    }
    return `https://${lang}.vrviet.vn/`;
}

export function getHomeVietnam(): string {
    if (window.location.origin.startsWith("http://103.")) {
        return origin + "/";
    }
    return `https://vrviet.vn/`;
}
export function getLinkProfileVietnam(): string {
    if (window.location.origin.startsWith("http://103.")) {
        return origin + "/profile";
    }
    return `https://vrviet.vn/profile`;
}

export function getLinkLoginGoogle(callback?: string): string {
    return `https://api.vrviet.vn/login/google?callback=${encodeURIComponent(callback)}`;
}

export function getLinkPost(slug: string): string {
    return `https://vrviet.vn/${slug}`;
}

export function getLinkEvents(slug: string): string {
    return `https://vrviet.vn/events/${slug}`;
}

export function getLinkSearch(text: string): string {
    return `https://vrviet.vn/search?text=${text}`;
}

export function getLinkDestination(slug: string): string {
    return `https://vrviet.vn/destination/${slug}`;
}

export function getLinkHpvnVote(): string {
    return `https://happy.vrviet.vn/happy-vietnam/vote`;
}

export function getLinkHpvnEnry(type: string): string {
    return `https://happy.vrviet.vn/happy-vietnam/contest-entry/${type}`;
}

export function getLinkSubmissionDetail(submissionId?: string): string {
    if (!submissionId) {
        return "";
    }
    return `https://happy.vrviet.vn/happy-vietnam/contest-entry-detail/${submissionId}`;
}
