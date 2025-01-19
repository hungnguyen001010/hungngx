import { getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import AuthorInfo from "./AuthorInfo";
import { LayoutMain } from "../../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getAuthorByUsername } from "@/modules/authors/get-author";
import { getDateSEO } from "@/utils/dayutils";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const author = await getAuthorByUsername(slug);

    if (!author) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo({
        title: author.displayName,
        description: author.displayName,
        image: getS3URL(author.avatarUrl || author.avatar),
        url: getLinkVietnamPage("authors/" + slug),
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

    const avatar = getS3URL(author.avatarUrl || author.avatar);

    return (
        <LayoutMain>
            <div
                style={{
                    background: avatar ? `linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(${getS3URL(avatar)})` : "",
                    backgroundSize: "100% 900px",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top",
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <AuthorInfo author={author} />
                </div>
            </div>
        </LayoutMain>
    );
}
