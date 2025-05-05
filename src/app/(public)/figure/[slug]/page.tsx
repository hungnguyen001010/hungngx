import { notFound } from "next/navigation";
import { getAuthorById, getAuthorByUsername, getAuthorFigureByUsername } from "@/modules/authors/get-author";
import ClientCommopment from "./client";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import { getS3URL } from "@/utils/url-utils";
import "./page.css";
import { getPostsByFigure } from "@/modules/pages/get-post";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }

    const author = await getAuthorFigureByUsername(slug);

    if (!author) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: author?.displayName,
            description: author?.displayName,
            image: getS3URL(author?.banner || author?.avatarUrl || author?.avatar, "640x360"),
            type: "article",
            other: {
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
        },
        author?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    if (!slug) {
        return notFound();
    }

    const author = await getAuthorFigureByUsername(slug);

    if (!author) {
        return notFound();
    }

    const posts = await getPostsByFigure(author.userId, 0, 18);

    return (
        <LayoutMain>
            <ClientCommopment author={author} posts={posts} />
        </LayoutMain>
    );
}
