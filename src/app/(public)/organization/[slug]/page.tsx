import { notFound } from "next/navigation";
import { getAuthorById, getAuthorByUsername } from "@/modules/authors/get-author";
import OrganizationTitle from "./OrganizationTitle";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";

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
        image: getS3URL(author.avatarUrl || author.avatar, "24x24"),
        url: getLinkVietnamPage("organization/" + slug),
        type: "article",
        other: {
            "article:publisher": "https://www.facebook.com/congthongtinvietnam",
        },
    });

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    if (!slug) {
        return notFound();
    }

    const author = await getAuthorByUsername(slug);

    if (!author || !author?.userId || author.userId <= 0) {
        return notFound();
    }

    return (
        <LayoutMain>
            <div className="v-page">
                <div className="v-container">
                    <div className="w-full px-4">
                        <OrganizationTitle author={author} />
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
