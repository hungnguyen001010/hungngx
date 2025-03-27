import { getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { LayoutMain } from "@/app/(public)/layout";
import { getDestinationBySlug } from "@/modules/destination/get-destination";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";

export async function generateMetadata({ params: { slug = "", slug2 = "" } }: { params: { slug: string; slug2: string } }) {
    if (!slug2) {
        return getMetaSeo();
    }
    const category = await getCategoryBySlug(slug2);
    const vlang = getLang();

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("destination/" + slug + "/category/" + slug2, vlang),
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

export default async function Page({ params: { slug = "", slug2 = "" } }) {
    if (!slug) {
        return notFound();
    }
    const destination = await getDestinationBySlug(slug);

    if (!destination) {
        return notFound();
    }

    const category = await getCategoryBySlug(slug2);

    if (!category) {
        return notFound();
    }

    return (
        <LayoutMain>
            <LDJson category={category} destination={destination.destination} />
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
                    <CategoryInfo category={category} destination={destination.category} />
                </div>
            </div>
        </LayoutMain>
    );
}
