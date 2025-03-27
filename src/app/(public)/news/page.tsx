import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain, NewsSection } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPostByCategories } from "@/modules/pages/get-post";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IMenuSidebar } from "@/models/types";
import { getPageBySlug } from "@/modules/pages/get-page";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";

export async function generateMetadata() {
    const category = await getCategoryBySlug("news");
    const vlang = getLang();

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("news", vlang),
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
    const page = await getPageBySlug("news");

    const category = await getCategoryBySlug("news");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategories(categoryIds, 12);

    const hero = ["a3fbc08eae814f6bab4ddc7937e226c8"];

    const menuSidebar: IMenuSidebar = {
        name: "News",
        value: "/news",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };
    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <LDJson slug="news" category={category} />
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
                <div className="v-page">
                    <div className="w-full session-width">
                        <NewsSection slug="chinh-tri" type="category" child={1} limit={18} />
                        <NewsSection slug="kinh-te" type="category" child={1} limit={18} />
                        <NewsSection slug="van-hoa-xa-hoi" type="category" child={1} limit={18} />
                        <NewsSection slug="du-lich" type="category" child={1} limit={18} />
                        <NewsSection slug="the-thao" type="category" child={1} limit={18} />
                        <NewsSection slug="the-gioi" type="category" child={1} limit={18} />
                        <NewsSection slug="video" type="category" child={1} limit={18} />
                        <NewsSection slug="nhan-quyen" type="category" child={1} limit={18} />
                        <NewsSection slug="bien-gioi-lanh-tho" type="category" child={1} limit={18} />
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
