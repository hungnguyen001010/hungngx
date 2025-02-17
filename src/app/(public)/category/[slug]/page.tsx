import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPostByCategories } from "@/modules/pages/get-post";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const category = await getCategoryBySlug(slug);

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkVietnamPage("category/" + slug),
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

export default async function Page({ params: { slug = "home" } }) {
    const category = await getCategoryBySlug(slug);

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategories(categoryIds, 24);

    return (
        <LayoutMain sidebarMenu={categoryChild?.map(c => ({ name: c.label, value: c.slug }))}>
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
