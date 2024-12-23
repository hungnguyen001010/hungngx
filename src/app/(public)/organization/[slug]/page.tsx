import { notFound } from "next/navigation";
import { getAuthorById, getAuthorByUsername } from "@/modules/authors/get-author";
import OrganizationTitle from "./OrganizationTitle";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import { getS3URL } from "@/utils/url-utils";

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

    if (!author) {
        return notFound();
    }

    return (
        <LayoutMain>
            <div className="w-full flex-center">
                <OrganizationTitle author={author} />
                {/* <FooterSile /> */}
            </div>
        </LayoutMain>
    );
}
