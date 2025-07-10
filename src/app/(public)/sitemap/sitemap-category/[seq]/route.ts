import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getCategoryAll, getCategoryAllBySeq } from "@/modules/categories/get-category";
import { getPostAll } from "@/modules/pages/get-post";
import { getTagAllBySeq } from "@/modules/tags/get-tag";
import { getLinkByLang, getS3URL, isLinkS3URL } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

function ParseInt(val: string): number {
    const result = parseInt(val);
    return isNaN(result) ? 0 : result;
}


export async function GET(req: Request, { params }: { params: { seq: string } }) {
    const seq = ParseInt((params.seq || "0")?.split(".xml")[0]);

    const categories = await getCategoryAllBySeq(seq, 1000);
    const vlang = getLang();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
       	    xmlns:xhtml="http://www.w3.org/1999/xhtml"
	        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        >
        ${categories
            ?.map(
                category => `
            <url>
                <loc>${getLinkByLang(`/category/${category.slug}`, vlang)}</loc>
                <lastmod>${new Date(category.tsUpdated).toISOString()}</lastmod>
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
