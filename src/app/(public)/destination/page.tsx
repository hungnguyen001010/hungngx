import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { notFound } from "next/navigation";
import { getTopDestination } from "@/modules/authors/get-author";
import { LayoutMain, NewsSection } from "../layout";
import { getLinkVietnamPage } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getPageBySlug } from "@/modules/pages/get-page";

export async function generateMetadata() {
    const slug = "destination";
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

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const page = await getPageBySlug("destination");

    const topDestination = await getTopDestination();
    if (!topDestination) {
        return notFound();
    }

    const hero = ["8f5303a8073b467786b98979a699e512"];

    return (
        <LayoutMain pageSidebar={page?.setting?.sidebar}>
            <div className="v-page">
                <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">Địa phương</h1>
                <div className="w-full session-width">
                    <NewsSection slug="hotspot" type="category" limit={24} />
                </div>
                <ClientCommopment topDestination={topDestination} />
            </div>
        </LayoutMain>
    );
}
