import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import ClientCommopment from "./client";
import { getDestinationBySlug } from "@/modules/destination/get-destination";
import HeroSection from "../HeroSection/HeroSection";
import { getSubmissions } from "@/modules/hpvn/get-hpvn";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const destination = await getDestinationBySlug(slug);

    if (!destination) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: destination?.category?.label,
            description: destination?.category?.description,
            image: destination?.category?.thumbUrl,
        },
        destination?.category?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const destination = await getDestinationBySlug(slug);

    if (!destination) {
        return notFound();
    }

    // search: ISubmissionSearch, page: number, pageSize: number
    const submissions = await getSubmissions(
        {
            sort: "day",
            location: "",
            order: "asc",
            type: "PHOTO",
            text: "",
        },
        0,
        6,
    );

    return (
        <LayoutMain customHero={<HeroSection submissions={submissions} />}>
            <div className="w-full flex-center">
                <div className="w-full max-w-[1192px]">
                    <ClientCommopment category={destination.category} listGroupCategory={destination.listGroupCategory} />
                </div>
            </div>
        </LayoutMain>
    );
}
