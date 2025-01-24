import { PUBLIC_DOMAIN_WEB } from '@/common/constant';
import { getCategoryAll } from '@/modules/categories/get-category';
import { getPostAll } from '@/modules/pages/get-post';
import { getLinkByLang, getS3URL } from '@/utils/url-utils';
import { getLang } from '@/utils/vlang';
import { NextApiRequest, NextApiResponse } from 'next';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: { page: string } }) {
    const page = parseInt(params.page as string || '0', 10) || 0;
    const pages = await getPostAll(page, 500);
    const vlang = getLang();

    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
       	    xmlns:xhtml="http://www.w3.org/1999/xhtml"
	        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        >
        ${pages?.listNewsPage?.map((page) => `
            <url>
                <loc>${getLinkByLang(page.slug, vlang)}</loc>
                <lastmod>${new Date(page.tsUpdated).toISOString()}</lastmod>
                {<image:image>
                    <image:loc>${getS3URL(page.thumbUrl)}</image:loc>
                </image:image>
                <changefreq>always</changefreq>
                <priority>1.0</priority>
            </url>`).join('')}
        </urlset>
  `;

    return new NextResponse(xsl, {
        headers: {
            'Content-Type': 'application/xml',
        },
    });
}