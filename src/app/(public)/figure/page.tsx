import { getPostByCategory, getPostTopFigure } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";
import { getTopFigure } from "@/modules/authors/get-author";
import { getPageBySlug } from "@/modules/pages/get-page";

export default async function Page({}) {
    const page = await getPageBySlug("figure");

    const topFigure = await getPostTopFigure(0, 17);

    const celebrities = await getTopFigure();

    if (!topFigure) {
        return notFound();
    }

    return (
        <LayoutMain pageSidebar={page?.setting?.sidebar}>
            <ClientCommopment posts={topFigure} celebrities={celebrities} />
        </LayoutMain>
    );
}
