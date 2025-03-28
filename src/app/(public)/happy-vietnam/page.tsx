import { getMetaSeo } from "@/utils/metaseo-utils";
import LatestNews from "./_components/LatestNews";
import LayoutHappy from "./layout-happy";
import ClientCommopment from "./client";
import { IHpvnEvent } from "@/models/hpvn";
import { getHpvnOutstands } from "@/modules/hpvn/get-hpvn";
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

    const hpvn2024: IHpvnEvent = {
        eventId: "123",
        slug: "happy-2024",
        title: "Happy 2024",
        name: "2024",
        running: true,
        tsEnd: 1760630400000,
        tsStart: 1729036800000,
        categoryId: "fb8452b2c31543879d15c282c16bcf79",
        outstands: [],
    };
    const hpvn2023: IHpvnEvent = {
        eventId: "456",
        slug: "happy-2023",
        title: "Happy 2023",
        name: "2023",
        running: false,
        tsEnd: 1729036800000,
        tsStart: 1697328000000,
        categoryId: "fb8452b2c31543879d15c282c16bcf79",
        outstands: [],
    };
    const outstands = await getHpvnOutstands("happy-2024", "PHOTO");
    hpvn2024.outstands = outstands;
    hpvn2023.outstands = outstands;
    const hpvnEvents = [hpvn2024];

    return (
        <LayoutHappy pageSidebar={page?.setting?.sidebar} category={category}>
            <ClientCommopment hpvnEvents={hpvnEvents} />
        </LayoutHappy>
    );
}
