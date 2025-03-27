import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getPostByCategories } from "@/modules/pages/get-post";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";

export async function generateMetadata() {
    const slug = "political-activities";
    const category = await getCategoryBySlug(slug);
    const vlang = getLang();

    if (!category) {
        return getMetaSeo();
    }
    const pageSEO = await getPageSEO("/" + slug);

    const metaSeo = getMetaSeo(
        {
            ...pageSEO,
            url: getLinkByLang(slug, vlang),
            type: "website",
        },
        category?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const page = await getPageBySlug("political-activities");

    const category = await getCategoryBySlug("political-activities");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategories(categoryIds, 24);

    const menuSidebar: IMenuSidebar = {
        name: category?.label,
        value: category.slug,
        domain: MAP_WEB_DOMAIN.CATEGORY,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <LDJson slug="political-activities" category={category} />
            <div
                style={{
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <CategoryInfo category={category} categoryIds={categoryIds} posts={posts} />
                </div>
            </div>
        </LayoutMain>
    );
}
