import { PUBLIC_DOMAIN_WEB } from '@/common/constant';
import { getPostAll } from '@/modules/pages/get-post';
import { getTagAll } from '@/modules/tags/get-tag';
import { getDateTimeDay } from '@/utils/dayutils';
import { NextResponse } from 'next/server';


export async function GET() {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const postTotals = await getPostAll();
    const site = postTotals.total / 500;
    const date = new Date(getDateTimeDay());

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <sitemap>
                <loc>${PUBLIC_DOMAIN_WEB}/sitemap/sitemap-author.xml</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${PUBLIC_DOMAIN_WEB}/sitemap/sitemap-organization.xml</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${PUBLIC_DOMAIN_WEB}/sitemap/sitemap-category.xml</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${PUBLIC_DOMAIN_WEB}/sitemap/sitemap-tag.xml</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${PUBLIC_DOMAIN_WEB}/sitemap/sitemap-page.xml</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            ${Array.from({ length: site + 1 }, (_, index) => {
        return `
                        <sitemap>
                            <loc>${PUBLIC_DOMAIN_WEB}/sitemap/post/${index}.xml</loc>
                            <lastmod>${date.toISOString()}</lastmod>
                        </sitemap>
                        `
    }).join("")}
    </sitemapindex>
  `;

    return new NextResponse(xsl, {
        headers: {
            'Content-Type': 'application/xml',
        },
    });
}