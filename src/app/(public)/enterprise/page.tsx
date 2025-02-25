import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";

export async function generateMetadata() {
    const slug = "enterprise";

    const category = await getCategoryBySlug(slug);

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
    const page = await getPageBySlug("enterprise");

    const category = await getCategoryBySlug("enterprise");

    if (!category) {
        return notFound();
    }
    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const hero = [category?.categoryId].concat(categoryChild.map(e => e.categoryId) || []);

    const menuSidebar: IMenuSidebar = {
        name: category?.label,
        value: "/enterprise",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };

    return (
        <LayoutMain hero={hero} menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <div
                style={{
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <CategoryInfo category={category} categoryChild={categoryChild} />
                </div>
            </div>
        </LayoutMain>
    );
}
