import { S3_URL } from "@/common/constant";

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
    return url;
}

export function getLinkSubmissionDetail(submissionId?: string): string {
    if (!submissionId) {
        return "";
    }
    return `http://vrviet.vn/happy-vietnam/contest-entry-detail/${submissionId}`;
}
