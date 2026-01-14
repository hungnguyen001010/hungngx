import moment from "moment";
import { getLinkByLang } from "./url-utils";

export function getListSiteMapPost(startDate: Date, currentDate: Date, vlang: string): { url: string; lastUpdate: Date }[] {
    const sitemaps: { url: string; lastUpdate: Date }[] = [];
    const current = new Date(startDate);
    let lastUpdate = current;

    while (current <= currentDate) {
        // Tạo lastUpdate là 23:59:59
        const lastUpdate = new Date(current);
        lastUpdate.setHours(23, 59, 59, 999);

        sitemaps.push({
            url: getLinkByLang(`/sitemap/sitemap-post/${moment(current).format("YYYY-MM-DD")}.xml`, vlang),
            lastUpdate: lastUpdate,
        });

        // Tăng 1 ngày
        current.setDate(current.getDate() + 1);
    }

    if (sitemaps.length > 1 && currentDate.getHours() > 6) {
        sitemaps.pop();
    }

    const dateInVietnam = moment(currentDate).format("YYYY-MM-DD");

    lastUpdate = new Date((currentDate.getTime() / 120000) * 120000);

    sitemaps.push({
        url: getLinkByLang(`/sitemap/sitemap-post/${dateInVietnam}.xml`, vlang),
        lastUpdate: lastUpdate,
    });

    sitemaps.sort((a: { url: string; lastUpdate: Date }, b: { url: string; lastUpdate: Date }) => b.lastUpdate.getTime() - a.lastUpdate.getTime());
    return sitemaps;
}

export function getListSiteMapTag(
    maxSeq: number,
    limit: number,
    range: number,
    currentDate: Date,
    vlang: string,
): { url: string; seq: number; lastUpdate: Date }[] {
    const sitemaps: { url: string; seq: number; lastUpdate: Date }[] = [];
    let current = 1;

    if (current > maxSeq) {
        return sitemaps;
    }

    const startDate = new Date("2024-07-01");
    startDate.setHours(0, 0, 0, 0);

    while (current <= maxSeq) {
        // Tạo lastUpdate là 23:59:59
        startDate.setDate(startDate.getDate() + 1);
        const lastUpdate = new Date();
        lastUpdate.setHours(0, 0, 0, 0);

        sitemaps.push({
            url: getLinkByLang(`/sitemap/sitemap-tag/${current}.xml`, vlang),
            lastUpdate: new Date(startDate),
            seq: current,
        });

        // Tăng 1 ngày
        current = current + range;
    }

    if (sitemaps.length > 1) {
        sitemaps[sitemaps.length - 1].lastUpdate = new Date();
    }

    const res = sitemaps
        .sort((a: { url: string; seq: number; lastUpdate: Date }, b: { url: string; seq: number; lastUpdate: Date }) => b.seq - a.seq)
        .slice(0, limit);

    return res;
}

export function getListSiteMapCategory(maxSeq: number, limit: number, currentDate: Date, vlang: string): { url: string; seq: number; lastUpdate: Date }[] {
    const sitemaps: { url: string; seq: number; lastUpdate: Date }[] = [];
    let current = 1;

    if (current > maxSeq) {
        return sitemaps;
    }

    while (current <= maxSeq) {
        // Tạo lastUpdate là 23:59:59
        const lastUpdate = new Date(current);
        lastUpdate.setHours(0, 0, 0, 0);

        sitemaps.push({
            url: getLinkByLang(`/sitemap/sitemap-category/${current}.xml`, vlang),
            lastUpdate: lastUpdate,
            seq: current,
        });

        // Tăng 1 ngày
        current = current + limit;
    }

    if (sitemaps.length > 1) {
        sitemaps[sitemaps.length - 1].lastUpdate = new Date((currentDate.getTime() / 120000) * 120000);
    }

    sitemaps.sort((a: { url: string; seq: number; lastUpdate: Date }, b: { url: string; seq: number; lastUpdate: Date }) => b.seq - a.seq);

    return sitemaps;
}
