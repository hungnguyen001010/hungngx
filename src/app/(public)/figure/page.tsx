import { getPostByCategory, getPostTopFigure } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";
import { getAllFigure, getTopFigure } from "@/modules/authors/get-author";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLang } from "@/utils/vlang";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import CategoryInfo from "./CategoryInfo";

export async function generateMetadata() {
    const category = await getCategoryBySlug("figure");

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

export default async function Page({}) {
    const page = await getPageBySlug("figure");
    const category = await getCategoryBySlug("figure");

    const post = await getPostByCategory(category.categoryId, 12);

    const topFigure = await getPostTopFigure(0, 17);

    const celebrities = await getTopFigure();

    const allFigure = await getAllFigure();

    if (!topFigure) {
        return notFound();
    }

    return (
        <LayoutMain pageSidebar={page?.setting?.sidebar}>
            <div className="v-page">
                <div className="v-container">
                    <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                        <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                        <h2 className="text-center font-merr-body-1 cinfo">{category?.description}</h2>
                    </div>
                </div>
            </div>
            <div className="w-full section-full flex-center ">
                <CategoryInfo posts={post} category={category} categoryIds={[category.categoryId]} />
            </div>
            <ClientCommopment posts={topFigure} allFigure={allFigure} celebrities={celebrities} />
        </LayoutMain>
    );
}
