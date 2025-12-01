import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPostByCategories } from "@/modules/pages/get-post";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";
import { menuSidebarHappy } from "@/common/menuSidebarHappy";

export async function generateMetadata() {
    const category = await getCategoryBySlug("ngay-hoi-viet-nam-hanh-phuc-vietnam-happy-fest-2025");

    if (!category) {
        return getMetaSeo();
    }
    const vlang = getLang();

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("ngay-hoi-viet-nam-hanh-phuc-vietnam-happy-fest-2025", vlang),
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
    const page = await getPageBySlug("ngay-hoi-viet-nam-hanh-phuc-vietnam-happy-fest-2025");

    const category = await getCategoryBySlug("ngay-hoi-viet-nam-hanh-phuc-vietnam-happy-fest-2025");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategories(categoryIds, 24);

    return (
        <LayoutMain menuSidebar={menuSidebarHappy} pageSidebar={page?.setting?.sidebar}>
            <LDJson category={category} />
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
