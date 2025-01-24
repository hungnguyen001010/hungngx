import { PUBLIC_DOMAIN_WEB } from '@/common/constant';
import { getPostAll } from '@/modules/pages/get-post';
import { getTagAll } from '@/modules/tags/get-tag';
import { getDateTimeDay } from '@/utils/dayutils';
import { getLinkSitemap } from '@/utils/url-utils';
import { getLang } from '@/utils/vlang';
import { NextResponse } from 'next/server';


export async function GET() {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const postTotals = await getPostAll();
    const vlang = getLang();
    const site = postTotals.total / 500;
    const date = new Date(getDateTimeDay());

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
         <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <sitemap>
                <loc>${getLinkSitemap('/sitemap/sitemap-author.xml', vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkSitemap('/sitemap/sitemap-organization.xml', vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkSitemap('/sitemap/sitemap-category.xml', vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkSitemap('/sitemap/sitemap-tag.xml', vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            <sitemap>
                <loc>${getLinkSitemap('/sitemap/sitemap-page.xml', vlang)}</loc>
                <lastmod>${date.toISOString()}</lastmod>
            </sitemap>
            ${Array.from({ length: site + 1 }, (_, index) => {
        return `
                        <sitemap>
                            <loc>${getLinkSitemap(`/sitemap/post/${index}.xml`, vlang)}</loc>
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