import { getCategoryById, getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import NewsInfo from "./NewsInfo";
import { LayoutMain } from "../../../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getTagBySlug } from "@/modules/tags/get-tag";
import { getHpvnEventDetail } from "@/modules/hpvn/get-hpvn";

export async function generateMetadata() {
    const slug = "happy-vietnam-news";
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

export default async function Page({
    params: { slug = "" },
    searchParams: { isPreview = "" },
}: {
    params: { slug: string };
    searchParams: { [key: string]: string };
}) {
    if (!slug) {
        return notFound();
    }

    const happyEvent = await getHpvnEventDetail(slug);

    console

    if (!happyEvent) {
        return notFound();
    }

    const category = await getCategoryById(happyEvent.categoryId);

    if (!category) {
        return notFound();
    }

    return (
        <LayoutMain>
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
                    <NewsInfo category={category} />
                </div>
            </div>
        </LayoutMain>
    );
}
