import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getPostByCategories } from "@/modules/pages/get-post";

export async function generateMetadata() {
    const slug = "political-activities";
    const category = await getCategoryBySlug(slug);

    if (!category) {
        return getMetaSeo();
    }
    const pageSEO = await getPageSEO("/" + slug);

    const metaSeo = getMetaSeo(
        {
            ...pageSEO,
            url: getLinkVietnamPage(slug),
            type: "website",
        },
        category?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const category = await getCategoryBySlug("political-activities");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategories(categoryIds, 24);

    return (
        <LayoutMain hero={categoryIds} sidebarMenu={categoryChild?.map(c => ({ name: c.label, value: c.slug }))}>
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
