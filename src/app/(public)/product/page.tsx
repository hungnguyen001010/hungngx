import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPostByCategories } from "@/modules/pages/get-post";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IMenuSidebar } from "@/models/types";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";

export async function generateMetadata() {
    const category = await getCategoryBySlug("product");
    const vlang = getLang();

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("product", vlang),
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
    const slug = "product";
    const page = await getPageBySlug(slug);

    const category = await getCategoryBySlug(slug);

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategories(categoryIds, 24);

    const menuSidebar: IMenuSidebar = {
        name: "Sản phẩm",
        value: "/product",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };
    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <LDJson slug={slug} category={category} />
            <div
                style={{
                    background: category?.thumbUrl
                        ? `linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(${getS3URL(category?.thumbUrl)})`
                        : "",
                    backgroundSize: "100% 900px",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top",
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <CategoryInfo category={category} posts={posts} categoryIds={categoryIds} />
                </div>
            </div>
        </LayoutMain>
    );
}
