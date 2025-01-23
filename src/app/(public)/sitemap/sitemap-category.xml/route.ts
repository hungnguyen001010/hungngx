import { PUBLIC_DOMAIN_WEB } from '@/common/constant';
import { getCategoryAll } from '@/modules/categories/get-category';
import { NextResponse } from 'next/server';

const date = new Date();

export async function GET() {
    const categories = await getCategoryAll();
    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
       	    xmlns:xhtml="http://www.w3.org/1999/xhtml"
	        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        >
        ${categories?.map((category) => `
            <url>
                <loc>${PUBLIC_DOMAIN_WEB}/category/${category.slug}</loc>
                <lastmod>${new Date(category.tsUpdated).toISOString()}</lastmod>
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