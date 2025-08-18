import { getDateTimeDay } from "@/utils/dayutils";
import { getLinkByLang, getLinkHappyByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";

export async function GET() {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const vlang = getLang();
    const date = new Date(getDateTimeDay());
    const currentDate = new Date();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <sitemap>
                <loc>${getLinkHappyByLang("/happy-vietnam/sitemap/sitemap-submission.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2025/photo.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2025/video.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2025/photo_album.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2024/photo.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2024/video.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2024/photo_album.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2023/photo.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2023/video.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkByLang("/happy-vietnam/sitemap/submission/happy-2023/photo_album.xml", vlang)}</loc>
                <lastmod>${currentDate.toISOString()}</lastmod>
            </sitemap>
    </sitemapindex>
  `;

    return new NextResponse(xsl, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
