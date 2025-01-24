import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getAuthorAllSitemap } from "@/modules/authors/get-author";
import { getDateTimeDay } from "@/utils/dayutils";
import { getLinkByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";


export async function GET() {
    const authors = await getAuthorAllSitemap(1);
    const size = authors.total / 500;
    const date = new Date(getDateTimeDay());
    const vlang = getLang();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
       	    xmlns:xhtml="http://www.w3.org/1999/xhtml"
	        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        >
        ${authors?.listAccount
            ?.map(
                author => `
            <url>
                <loc>${getLinkByLang(`/authors/${author.userName}`, vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
                <changefreq>always</changefreq>
                <priority>1.0</priority>
            </url>`,
            )
            .join("")}
        </urlset>
    `;

    return new NextResponse(xsl, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
