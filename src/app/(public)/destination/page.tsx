import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { notFound } from "next/navigation";
import { getTopDestination } from "@/modules/authors/get-author";
import { LayoutMain, NewsSection } from "../layout";
import { getLinkByLang, getLinkVietnamPage } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";
import CategoryPostClient from "@/components/client/post/CategoryPostClient";
import { getListPostsByCategory } from "@/modules/pages/get-post-client";

export async function generateMetadata() {
    const category = await getCategoryBySlug("destination");

    if (!category) {
        return getMetaSeo();
    }
    const vlang = getLang();

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("figure", vlang),
            type: "article",
            other: {
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
        },
        category?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const page = await getPageBySlug("destination");
    const category = await getCategoryBySlug("destination");

    if (!category) {
        return notFound();
    }
    const topDestination = await getTopDestination();
    if (!topDestination) {
        return notFound();
    }

    const hero = ["8f5303a8073b467786b98979a699e512"];

    const initialPosts = await getListPostsByCategory(category?.categoryId, 0, 6);

    return (
        <LayoutMain pageSidebar={page?.setting?.sidebar}>
            <LDJson category={category} />
            <div className="v-page">
                <div className="w-full session-width">
                    <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                    <h2 className="text-center font-merr-body-1 cinfo px-4 md:px-20 lg:px-60 pb-4 md:pb-8">{category?.description}</h2>
                    <NewsSection slug="hotspot" type="category" limit={24} />
                    <CategoryPostClient category={category} child={1} initialPosts={initialPosts} />
                </div>
                <ClientCommopment topDestination={topDestination} />
            </div>
        </LayoutMain>
    );
}
