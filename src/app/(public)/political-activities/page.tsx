import { getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import CategoryInfo from "./CategoryInfo";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getS3URL } from "@/utils/url-utils";

export async function generateMetadata() {
    const category = await getCategoryBySlug("political-activities");

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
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

    return (
        <LayoutMain hero={true}>
            <div
                style={{
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <CategoryInfo category={category} />
                </div>
            </div>
        </LayoutMain>
    );
}
