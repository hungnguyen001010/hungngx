import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategory, getPostByTag, getPostByTags } from "@/modules/pages/get-post";
import React from "react";
import { LayoutMain, NewsSection } from "./layout";
import CarouselEvent from "@/components/client/pages/home/carousel-event";
import { getEvents, getEventTops } from "@/modules/events/get-event";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getTagBySlug } from "@/modules/tags/get-tag";
import { getPageBySlug } from "@/modules/pages/get-page";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";

export async function generateMetadata() {
    const slug = "";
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

export default async function Home() {
    const [pageRes, eventsRes, postsVideoRes] = await Promise.allSettled([
        getPageBySlug("home"),
        getEventTops(),
        getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4),
    ]);

    const events = eventsRes.status === "fulfilled" ? eventsRes.value : null;

    const page = pageRes.status === "fulfilled" ? pageRes.value : null;

    const postsVideo = postsVideoRes.status === "fulfilled" ? postsVideoRes.value : null;

    const hero = ["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"];

    return (
        <LayoutMain hero={hero} tick={1} pageSidebar={page?.setting?.sidebar}>
            <LDJson />
            <div className="v-page">
                <div className="v-container">
                    <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                        <h1 className="font-merr-h2-strong color-title">Vietnam.vn – Nền tảng quảng bá hình ảnh Việt Nam</h1>
                        <h2 className="font-merr-body-1 cinfo mt-">
                            Cung cấp thông tin chính thức về Việt Nam; thông tin tình hình thế giới vào Việt Nam; thông tin quảng bá hình ảnh Việt Nam; tích hợp
                            mạng xã hội và cơ sở dữ liệu thông tin đối ngoại. Hỗ trợ người dùng trải nghiệm một Việt Nam thực trên không gian số.
                        </h2>
                    </div>
                    <NewsSection slug="50-nam-thong-nhat-dat-nuoc" type="tag" limit={30} />
                    <NewsSection slug="nam-du-lich-quoc-gia-hue-2025" type="tag" limit={30} />
                    <NewsSection slug="ky-nguyen-vuon-minh" type="tag" limit={30} />
                    <NewsSection slug="news" type="category" limit={30} tick={1} />
                    <NewsSection slug="political-activities" type="page" child={1} limit={30} />
                    <NewsSection slug="destination" type="page" child={1} limit={30} />
                    <CarouselEvent events={events} />
                </div>
                <div className="w-full">
                    <HappyVietNameSection></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="ai-semiconductors" type={"category"} child={1} limit={30} />
                    <NewsSection slug="enterprise" type={"category"} child={2} limit={30} />
                    <NewsSection slug="product" type={"category"} child={1} limit={30} />
                    <NewsSection slug="di-san" type={"category"} child={1} limit={30} />
                    {/* <NewsSection slug="education" type="category" /> */}
                    <NewsSection slug="figure" type={"category"} child={1} limit={30} />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia></Multimedia>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="data" type={"category"} child={1} limit={30} />
                </div>
            </div>
        </LayoutMain>
    );
}
