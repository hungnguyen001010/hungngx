import { MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_BASE, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import { getPostAll } from "@/modules/pages/get-post";
import { getTagAll } from "@/modules/tags/get-tag";
import { getDateTimeDay } from "@/utils/dayutils";
import { getLinkByLang } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";

const startDate = new Date("2025-01-01"); // Ngày bắt đầu

export async function GET() {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const pages = await getPostAll(0, 1500, -1, -1, 180, "", "tsPublished");
    const vlang = getLang();
    const date = new Date(getDateTimeDay());

    const xsl = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
        <channel>
            <title>${META_DATA.siteName}</title>
            <link><![CDATA[${getLinkByLang("/", vlang)}]]></link>
            <description><![CDATA[${META_DATA.description}]]></description>
            <lastBuildDate><![CDATA[${date.toUTCString()}]]></lastBuildDate>
            <docs>https://validator.w3.org/feed/docs/rss2.html</docs>
            <atom:link href="${getLinkByLang("/sitemap.rss", vlang)}" rel="self" type="application/rss+xml" />
            <ttl><![CDATA[60]]></ttl>
            ${pages?.listNewsPage
                .map((page, _) => {
                    return `<item>
                    <guid><![CDATA[${getLinkByLang(page.slug, vlang)}]]></guid>
                    <link><![CDATA[${getLinkByLang(page.slug, vlang)}]]></link>
                    <title><![CDATA[ ${page.title} ]]></title>
                    <pubDate><![CDATA[${new Date(page.tsPublished).toUTCString()}]]></pubDate>
                </item>`;
                })
                .join("")}
        </channel>
    </rss>
  `;

    return new NextResponse(xsl, {
        headers: {
            "Content-Type": "application/xml",
        },
    });
}
