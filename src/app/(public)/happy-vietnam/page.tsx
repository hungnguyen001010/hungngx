import { getMetaSeo } from "@/utils/metaseo-utils";
import LatestNews from "./_components/LatestNews";
import LayoutHappy from "./layout-happy";
import ClientCommopment from "./client";
import { IHpvnEvent } from "@/models/hpvn";
import { getHpvnHome, getHpvnOutstands } from "@/modules/hpvn/get-hpvn";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getCategoryBySlug } from "@/modules/categories/get-category";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    const metaSeo = getMetaSeo({
        type: "article",
        other: {
            "article:publisher": "https://www.facebook.com/congthongtinvietnam",
        },
    });
    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const page = await getPageBySlug("happy-vietnam");
    const category = await getCategoryBySlug("happy-vietnam");
    const hpvnEvents = await getHpvnHome();

    return (
        <LayoutHappy pageSidebar={page?.setting?.sidebar} category={category}>
            <ClientCommopment hpvnEvents={hpvnEvents} />
        </LayoutHappy>
    );
}
