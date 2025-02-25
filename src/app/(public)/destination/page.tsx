import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { notFound } from "next/navigation";
import { getTopDestination } from "@/modules/authors/get-author";
import { LayoutMain } from "../layout";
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
        <LayoutMain hero={hero} pageSidebar={page?.setting?.sidebar}>
            <ClientCommopment topDestination={topDestination} />
        </LayoutMain>
    );
}
