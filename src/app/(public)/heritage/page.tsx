import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { LayoutMain, NewsSection } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IMenuSidebar } from "@/models/types";
import { getPageBySlug } from "@/modules/pages/get-page";

export async function generateMetadata() {
    const category = await getCategoryBySlug("di-san");

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkVietnamPage("category/di-san"),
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
    const page = await getPageBySlug("heritage");

    const category = await getCategoryBySlug("di-san");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const menuSidebar: IMenuSidebar = {
        name: "Di sản",
        value: "/di-san",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };
    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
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
                <div className="v-page">
                    <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                    <div className="w-full session-width">
                        <NewsSection slug="quan-the-di-tich-co-do-hue" type="tag" limit={18} />
                        <NewsSection slug="pho-co-hoi-an" type="tag" limit={18} />
                        <NewsSection slug="thanh-dia-my-son" type="tag" limit={18} />
                        <NewsSection slug="khu-di-tich-hoang-thanh-thang-long" type="tag" limit={18} />
                        <NewsSection slug="thanh-nha-ho" type="tag" limit={18} />
                        <NewsSection slug="vuon-quoc-gia-phong-nha-ke-bang" type="tag" limit={18} />
                        <NewsSection slug="vinh-ha-long" type="tag" limit={18} />
                        <NewsSection slug="quan-the-danh-thang-trang-an" type="tag" limit={18} />
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
