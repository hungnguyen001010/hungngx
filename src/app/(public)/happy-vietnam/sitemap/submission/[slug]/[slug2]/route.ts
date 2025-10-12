import { getHpvnEventDetail, getSubmissions } from "@/modules/hpvn/get-hpvn";
import { getLinkSubmissionDetailServer, getS3URL, isLinkS3HappyURL } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { slug: string; slug2: string } }) {
    // <?xml version="1.0" encoding="UTF-8"?>
    // <?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl?sitemap=tag"?>
    const type = (params.slug2 || "0")?.split(".xml")[0].toUpperCase();
    const slug = (params.slug || "0")?.split(".xml")[0].toLowerCase();
    const happyEvent = await getHpvnEventDetail(slug);

    if (!happyEvent) {
        return NextResponse.redirect("https://happy.vietnam.vn/", 302);
    }

    const search = {
        eventId: happyEvent.eventId,
        type: type,
        authorId: "",
        location: "",
        home: 0,
        reason: "sitemap-slug",
        sort: "tsPublished",
        order: "desc",
        random: 0,
        text: "",
    };
    const submissions = await getSubmissions(search, 0, 2000);
    const vlang = getLang();
    const getImageAblum = submission => {
        if (submission.type != "PHOTO_ALBUM" || !submission?.data?.resources || submission?.data?.resources?.length < 1) {
            return "";
        }
        let res = "";
        for (let i = 1; i < submission?.data?.resources?.length; i++) {
            res =
                res +
                `${
                    isLinkS3HappyURL(getS3URL(submission?.data?.resources?.[i]?.thumpId))
                        ? `<image:image>
                    <image:loc>${getS3URL(submission?.data?.resources?.[i]?.thumpId)}</image:loc>
                </image:image>`
                        : ``
                }`;
        }
        return res;
    };
    const xsl = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap/default-sitemap.xsl"?>
        <urlset
            xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
            xmlns:xhtml="http://www.w3.org/1999/xhtml"
            xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
            xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
        >
        ${submissions
            ?.map(
                submission => `
            <url>
                <loc>${getLinkSubmissionDetailServer(submission.submissionId, vlang)}</loc>
                <lastmod>${new Date(submission.tsUpdated).toISOString()}</lastmod>
                <priority>1</priority>
                <changefreq>daily</changefreq>
                ${
                    isLinkS3HappyURL(getS3URL(submission?.data?.resources?.[0]?.thumpId))
                        ? `<image:image>
                    <image:loc>${getS3URL(submission?.data?.resources?.[0]?.thumpId)}</image:loc>
                </image:image>`
                        : ``
                }
                ${getImageAblum(submission)}
                ${
                    submission.type == "VIDEO" && isLinkS3HappyURL(getS3URL(submission?.data?.resources?.[0]?.resourceId))
                        ? `<video:video>
                    ${
                        isLinkS3HappyURL(getS3URL(submission?.data?.resources?.[0]?.resourceId))
                            ? `<video:thumbnail_loc>${getS3URL(submission?.data?.resources?.[0]?.resourceId)}</video:thumbnail_loc>`
                            : ``
                    }
                    <video:title><![CDATA[ ${submission.title} ]]></video:title>
                    <video:content_loc>${getS3URL(submission?.data?.resources?.[0]?.resourceId)}</video:content_loc>
                    <video:player_loc>${getS3URL(submission?.data?.resources?.[0]?.resourceId)}</video:player_loc>
                   ${submission.author?.displayName ? `<video:uploader><![CDATA[ ${getS3URL(submission.author?.displayName)} ]]></video:uploader>` : ``}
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
