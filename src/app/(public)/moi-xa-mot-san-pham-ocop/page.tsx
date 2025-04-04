import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { LayoutMain } from "../layout";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";
import CategoryInfo from "./CategoryInfo";
import { getPostByCategories, getPostByCategory } from "@/modules/pages/get-post";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage } from "@/utils/url-utils";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";

export async function generateMetadata() {
    const category = await getCategoryBySlug("moi-xa-mot-san-pham-ocop");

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

export default async function Page() {
    const page = await getPageBySlug("moi-xa-mot-san-pham-ocop");
    const category = await getCategoryBySlug("moi-xa-mot-san-pham-ocop");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryId = category.categoryId;
    if (!categoryId) {
        return notFound();
    }

    const posts = await getPostByCategory(categoryId, 24);

    const menuSidebar: IMenuSidebar = {
        name: category?.label,
        value: "/product",
        domain: MAP_WEB_DOMAIN.VIETNAM,
    };

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <LDJson category={category} />
            <div
                style={{
                    minHeight: "900px",
                }}
            >
                <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                <div className="w-full flex-center">
                    <CategoryInfo category={category} posts={posts} categoryIds={categoryId} />
                </div>
            </div>
        </LayoutMain>
    );
}
