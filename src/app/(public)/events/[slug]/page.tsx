import { notFound } from "next/navigation";
import { getEventBySlug } from "@/modules/events/get-event";
import { Button, Flex, Layout, Tabs, TabsProps } from "antd";
import { Header as AntdHeader, Content } from "antd/lib/layout/layout"; // Alias import for antd Header
import TitleHeroEvent from "./TitleHeroEvent";
import BodyEvent from "./BodyEvent";
import TitleEvent from "./TitleEvent";
import { getMetaSeo } from "@/utils/metaseo-utils";
import NewsSectionEvent from "./NewsSectionEvent";
import { LayoutMain } from "../../layout";
import EventRecomendSection from "./EventRecomendSection";
import { getS3URL } from "@/utils/url-utils";
import { getDateSEO } from "@/utils/dayutils";
import "./page.css";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const detailEvent = await getEventBySlug(slug);

    if (!detailEvent) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: detailEvent.title,
            description: detailEvent?.description || detailEvent?.content?.slice(0, 200) || detailEvent?.title,
            image: getS3URL(detailEvent?.thumbUrl, "640x360"),
            type: "article",
            other: {
                "article:start_time": getDateSEO(detailEvent?.tsStart),
                "article:end_time": getDateSEO(detailEvent?.tsEnd),
                "article:published_time": getDateSEO(detailEvent?.tsPublished),
                "article:modified_time": getDateSEO(detailEvent?.tsUpdated),
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
        },
        detailEvent?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "home" } }) {
    const detailEvent = await getEventBySlug(slug);

    if (!detailEvent || !detailEvent.content) {
        return notFound();
    }

    return (
        <LayoutMain sidebar={false}>
            <Flex vertical className="w-full items-center" justify="center">
                <div className="w-full">
                    <div style={{ height: 515, width: "auto" }}>
                        <img loading="lazy" src={detailEvent.thumbUrl} alt={detailEvent.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                </div>
                <Layout className="bg-white">
                    <div className="w-full flex-center">
                        <div className="container mx-auto px-4 w-full max-w-[792px]">
                            <AntdHeader className="bg-white mt-4 px-0 h-full">
                                <div className="container mx-auto">
                                    <h1
                                        className="font-merr-title color-title"
                                        style={{
                                            marginTop: "20px",
                                            marginBottom: "20px",
                                            textAlign: "left",
                                        }}
                                    >
                                        {detailEvent.title}
                                    </h1>
                                    <TitleHeroEvent detailEvent={detailEvent} />
                                    <TitleEvent detailEvent={detailEvent} />
                                </div>
                            </AntdHeader>
                            <Content>
                                <BodyEvent detailEvent={detailEvent} />
                            </Content>
                        </div>
                    </div>
                </Layout>
                {/* <div className="w-full">
                    <NewsSectionEvent author={detailEvent?.author} />
                </div> */}
                <div className="w-full  bg-[#142A6C]">
                    <EventRecomendSection author={detailEvent?.author} />
                </div>
            </Flex>
        </LayoutMain>
    );
}
