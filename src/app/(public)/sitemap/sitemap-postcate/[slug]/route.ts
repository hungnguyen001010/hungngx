import { PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getCategoryAll, getCategoryAllBySeq, getCategoryBySlug } from "@/modules/categories/get-category";
import { getPostAll, getPostByCategory } from "@/modules/pages/get-post";
import { getTagAllBySeq } from "@/modules/tags/get-tag";
import { getLinkByLang, getS3URL, isLinkS3URL } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { slug: string } }) {
    const slug = (params.slug || "0")?.split(".xml")[0];

    const category = await getCategoryBySlug(slug);
    if (category == null) {
        return;
    }
    const vlang = getLang();
    const pages = await getPostByCategory(category.categoryId, 500, 0);

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
       	    xmlns:xhtml="http://www.w3.org/1999/xhtml"
	        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
            xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
        >
        ${pages?.map(
                page => `
            <url>
                <loc>${getLinkByLang(page.slug, vlang)}</loc>
                <lastmod>${new Date(page.tsUpdated).toISOString()}</lastmod>
                <priority>1</priority>
                <changefreq>daily</changefreq>
                ${
                    isLinkS3URL(getS3URL(page.thumbUrl))
                        ? `<image:image>
                    <image:loc>${getS3URL(page.thumbUrl)}</image:loc>
                </image:image>`
                        : ``
                }
                ${
                    page.thumbType == "VIDEO" && isLinkS3URL(getS3URL(page.thumbVideo))
                        ? `<video:video>
                    ${isLinkS3URL(getS3URL(page.thumbUrl)) ? `<video:thumbnail_loc>${getS3URL(page.thumbUrl)}</video:thumbnail_loc>` : ``}
                    <video:title><![CDATA[ ${page.title} ]]></video:title>
                    <video:content_loc>${getS3URL(page.thumbVideo)}</video:content_loc>
                    <video:player_loc>${getS3URL(page.thumbVideo)}</video:player_loc>
                   ${page.author?.displayName ? `<video:uploader><![CDATA[ ${getS3URL(page.author?.displayName)} ]]></video:uploader>` : ``}
                </video:video>`
                        : ``
                }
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
