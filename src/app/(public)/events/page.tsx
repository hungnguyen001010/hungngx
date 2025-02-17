import { notFound } from "next/navigation";
import { Flex } from "antd";
import { getEvents, getEventTops } from "@/modules/events/get-event";
import HeroSectionEvent from "./HeroSectionEvent/HeroSectionEvent";
import HeaderSection from "./HeaderSection";
import EventListSection from "./EventListSection";
import OrganizerSection from "./OrganizerSection";
import { LayoutMain } from "../layout";
import EventTopSection from "./EventTopSection";
import { getTopOrganization } from "@/modules/authors/get-author";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage } from "@/utils/url-utils";
import "./page.css";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export async function generateMetadata() {
    const slug = "events";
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
    const topOrganization = await getTopOrganization();
    const events = (await getEventTops())?.slice(0, 12) || [];
    const menuSidebar: IMenuSidebar = {
        name: "Sự kiện",
        value: "/events",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        target: "_self",
        children: [
            {
                name: "Đang diễn ra",
                value: "events#inprogress",
                domain: MAP_WEB_DOMAIN.VIETNAM,
                target: "_self",
            },
            {
                name: "Sắp diễn ra",
                value: "events#hastakenplace",
                domain: MAP_WEB_DOMAIN.VIETNAM,
                target: "_self",
            },
            {
                name: "Đã kết thúc",
                value: "events#ended",
                domain: MAP_WEB_DOMAIN.VIETNAM,
                target: "_self",
            },
        ],
    };

    return (
        <LayoutMain menuSidebar={menuSidebar}>
            <div className="v-page">
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSectionEvent type={0} events={events} />
                </div>
                <div className="v-container mt-6 md:mt-10">
                    <div className="w-full px-4">
                        <HeaderSection />
                    </div>
                    <div className="w-full px-[7px] py-4 md:py-10">
                        <EventListSection />
                    </div>
                    <div className="w-full px-4">
                        <OrganizerSection topOrganization={topOrganization} />
                    </div>
                </div>
                <div className="min-h-hero w-full max-h-hero d-flex mt-6 md:mt-10">
                    <HeroSectionEvent type={1} events={events} />
                </div>
                <div className="v-container mt-6 md:mt-10">
                    <div className="w-full px-[7px] py-4 md:py-10">
                        <EventTopSection />
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
