import { PUBLIC_DOMAIN, PUBLIC_DOMAIN_ID, S3_URL } from "@/common/constant";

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

export function getLoginURL(callback: string = ""): string {
    let url = `${PUBLIC_DOMAIN_ID}/login`;
    if (callback) {
        url = url + `?callback=${encodeURIComponent(callback)}`;
    }
    return url;
}

export function getLinkPost(slug: string): string {
    return `${PUBLIC_DOMAIN}/${slug}`;
}

export function getLinkHpvnVote(): string {
    return `http://vrviet.vn/happy-vietnam/vote`;
}

export function getLinkHpvnEnry(type: string): string {
    return `http://vrviet.vn/happy-vietnam/contest-entry/${type}`;
}

export function getLinkSubmissionDetail(submissionId?: string): string {
    if (!submissionId) {
        return "";
    }
    return `http://vrviet.vn/happy-vietnam/contest-entry-detail/${submissionId}`;
}
