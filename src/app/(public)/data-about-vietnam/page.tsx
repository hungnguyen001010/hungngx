import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";
import { getCategoryTreeData } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getLinkVietnamPage } from "@/utils/url-utils";
import { getPageBySlug } from "@/modules/pages/get-page";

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

    if (!listData) {
        return notFound();
    }

    return (
        <LayoutMain pageSidebar={page?.setting?.sidebar}>
            <ClientCommopment listData={listData} />
        </LayoutMain>
    );
}
