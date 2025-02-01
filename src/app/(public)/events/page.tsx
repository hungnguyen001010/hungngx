import { notFound } from "next/navigation";
import { Flex } from "antd";
import { getEvents } from "@/modules/events/get-event";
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

    return (
        <LayoutMain>
            <div className="w-full">
                <Flex vertical className="w-full items-center" justify="center">
                    <div className="min-h-hero w-full max-h-hero d-flex">
                        <HeroSectionEvent type={0} />
                    </div>
                    <div className="v-container mt-6 md:mt-10">
                        <HeaderSection />
                    </div>
                    <div className="v-container-card py-4 md:py-10">
                        <EventListSection />
                    </div>

                    <OrganizerSection topOrganization={topOrganization} />
                    <div className="min-h-hero w-full max-h-hero d-flex mt-10">
                        <HeroSectionEvent type={1} />
                    </div>
                    <EventTopSection />
                </Flex>
            </div>
        </LayoutMain>
    );
}
