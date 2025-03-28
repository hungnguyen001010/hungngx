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
import { getLinkByLang, getLinkVietnamPage } from "@/utils/url-utils";
import "./page.css";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getLang } from "@/utils/vlang";

export async function generateMetadata() {
    const slug = "events";
    const pageSEO = await getPageSEO("/" + slug);
    const vlang = getLang();

    const metaSeo = getMetaSeo({
        ...pageSEO,
        url: getLinkByLang(slug, vlang),
        type: "website",
    });

    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const topOrganization = await getTopOrganization();
    const events = (await getEventTops())?.slice(0, 12) || [];
    const page = await getPageBySlug("events");
    console.log("events", events)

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
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <div className="v-page">
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSectionEvent type={0} events={events} />
                </div>
                <div className="v-container">
                    <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                        <div className="font-merr-h2-strong color-title">Sự kiện</div>
                        <div className="font-merr-body-1 cinfo mt-2">
                            Những sự kiện nổi bật trong cả nước được cập nhật đầy đủ, phản ánh đa chiều về đời sống chính trị, kinh tế, văn hóa – xã hội hết sức
                            sôi động và giàu bản sắc của Việt Nam.
                        </div>
                    </div>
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
            </div>
        </LayoutMain>
    );
}
