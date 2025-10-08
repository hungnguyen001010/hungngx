import { getTagBySlug } from "@/modules/tags/get-tag";
import { notFound } from "next/navigation";
import { LayoutMain } from "../../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPostByTag } from "@/modules/pages/get-post";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";
import TagInfo from "../../tag/[slug]/TagInfo";
import HeaderHPVN from "../header";
import LayoutHappy from "../layout-happy";

export async function generateMetadata() {
    const slug = "nghe-an-hanh-phuc-happy-nghe-an-2025";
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
            image: tag.label,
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

export default async function Page() {
    const tag = await getTagBySlug("nghe-an-hanh-phuc-happy-nghe-an-2025");

    if (!tag) {
        return notFound();
    }
    const posts = await getPostByTag(tag?.tagId, 24);

    return (
        <LayoutHappy pageSidebar={tag?.setting?.sidebar}>
            <LDJson tag={tag} />
            <div className="w-full flex-center">
                <TagInfo tag={tag} posts={posts} />
            </div>
        </LayoutHappy>
    );
}
