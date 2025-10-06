import { getTagBySlug } from "@/modules/tags/get-tag";
import { notFound } from "next/navigation";
import { LayoutMain } from "../../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPostByTag } from "@/modules/pages/get-post";
import TagInfo from "./TagInfo";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const tag = await getTagBySlug(slug);
    const vlang = getLang();

    if (!tag) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: tag.label,
            description: tag.description,
            image: tag?.thumbUrl,
            url: getLinkByLang("tag/" + slug, vlang),
            type: "article",
            other: {
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
        },
        tag?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "home" } }) {
    const tag = await getTagBySlug(slug);

    if (!tag) {
        return notFound();
    }
    const posts = await getPostByTag(tag?.tagId, 24);

    return (
        <LayoutMain pageSidebar={tag?.setting?.sidebar}>
            <LDJson tag={tag} />
            <div
                style={{
                    background: tag?.thumbUrl ? `linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(${getS3URL(tag?.thumbUrl)})` : "",
                    backgroundSize: "100% 900px",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top",
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <TagInfo tag={tag} posts={posts} />
                </div>
            </div>
        </LayoutMain>
    );
}
