import { getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import AuthorInfo from "./AuthorInfo";
import { LayoutMain } from "../../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getAuthorByUsername } from "@/modules/authors/get-author";
import { getDateSEO } from "@/utils/dayutils";
import { getPostByAuthor } from "@/modules/pages/get-post";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";
import { LANGE_SUPPORT } from "@/common/constant";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }

    const author = await getAuthorByUsername(slug);

    if (!author) {
        return getMetaSeo();
    }
    const vlang = getLang();

    const languageUrls = {};
    LANGE_SUPPORT.forEach(e => {
        if (e != vlang) {
            languageUrls[e] = getLinkByLang("authors/" + slug, e);
        }
    });
    const metaSeo = getMetaSeo({
        title: author.displayName,
        description: author.displayName,
        image: getS3URL(author.avatarUrl || author.avatar, "128x128"),
        url: getLinkByLang("authors/" + slug, vlang),
        languageUrls: languageUrls,
        type: "article",
        other: {
            "article:publisher": "https://www.facebook.com/congthongtinvietnam",
        },
    });

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "home" } }) {
    const author = await getAuthorByUsername(slug);

    if (!author) {
        return notFound();
    }

    const avatar = getS3URL(author.meta?.image);

    const posts = await getPostByAuthor(author?.slug, 24);

    return (
        <LayoutMain>
            <LDJson author={author} />
            <div
                style={{
                    background: avatar ? `linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(${avatar})` : "",
                    backgroundSize: "100% 900px",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top",
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <AuthorInfo author={author} posts={posts} />
                </div>
            </div>
        </LayoutMain>
    );
}
