import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";
import { getCategoryTreeData } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getLinkVietnamPage } from "@/utils/url-utils";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getPostByCategory } from "@/modules/pages/get-post";
import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IMenuSidebar } from "@/models/types";

export async function generateMetadata() {
    const slug = "data";
    const pageSEO = await getPageSEO("/" + slug);

    const metaSeo = getMetaSeo({
        ...pageSEO,
        url: getLinkVietnamPage(slug),
        type: "website",
    });

    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const listData = await getCategoryTreeData();
    const page = await getPageBySlug("data-about-vietnam");
    const category = await getCategoryBySlug("data");

    if (!category) {
        return notFound();
    }
    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const menuSidebar: IMenuSidebar = {
        name: "Data",
        value: "/data",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };

    async function NewsSectionCategory({ slug }: { slug: string }) {
        const postDataCate = await getCategoryBySlug(slug);
        const postData = await getPostByCategory(postDataCate?.categoryId, 24);
        return <NewsSectionHome type="category" categoryInfo={postDataCate} posts={postData} />;
    }

    async function NewsSection({ slug }: { slug: string }) {
        return <NewsSectionCategory slug={slug} />;
    }

    if (!listData) {
        return notFound();
    }

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <div className="v-page">
                <ClientCommopment listData={listData} />
                <div className="v-container">
                    <NewsSection slug="documents" />
                    <NewsSection slug="tranh" />
                    <NewsSection slug="videos-about-vietnam" />
                    <NewsSection slug="giai-thuong-toan-quoc-ve-thong-tin-doi-ngoai" />
                    <NewsSection slug="parliamentarians-9th-images" />
                    <NewsSection slug="giai-thuong-toan-quoc-ve-thong-tin-doi-ngoai" />
                    <NewsSection slug="grand-prix-of-binh-dinh-vietnam" />
                </div>
            </div>
        </LayoutMain>
    );
}
