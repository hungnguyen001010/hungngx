import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategory, getPostByTag, getPostByTags } from "@/modules/pages/get-post";
import React from "react";
import { LayoutMain, NewsSection, VietnamStoreIframe } from "./layout";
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
import { getSubmissions } from "@/modules/hpvn/get-hpvn";
import { BannerHappy } from "@/layouts/original/components/BannerHappy";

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
    const searchHPVN = {
        eventId: "9de21a8a328d41dda9db54415ebee696",
        type: "PHOTO",
        sort: "random",
        order: "desc",
        text: "",
        random: new Date().getTime() / 300000,
        location: "",
    };
    const [pageRes, eventsRes, postsVideoRes, submissionRes] = await Promise.allSettled([
        getPageBySlug("home"),
        getEventTops(),
        getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4),
        getSubmissions(searchHPVN, 0, 100),
    ]);
    // search: ISubmissionSearch, page: number, pageSize: number
    const events = eventsRes.status === "fulfilled" ? eventsRes.value : null;

    const page = pageRes.status === "fulfilled" ? pageRes.value : null;

    const postsVideo = postsVideoRes.status === "fulfilled" ? postsVideoRes.value : null;

    const submissions = (submissionRes.status === "fulfilled" ? submissionRes.value || [] : []).sort((_a, _b) => 0.5 - Math.random())?.slice(0, 4);

    const hero = ["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"];

    return (
        <LayoutMain hero={hero} tick={1} pageSidebar={page?.setting?.sidebar}>
            <LDJson />
            <div className="v-page">
                <div className="v-container">
                    <div className="text-center pt-4 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                        <h1 className="text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{page?.title}</h1>
                        <h2 className="font-merr-body-1 cinfo">{page?.description}</h2>
                    </div>
                    <BannerHappy />
                    <NewsSection slug="tong-thong-phap-va-phu-nhan-tham-viet-nam" type="tag" limit={30} />
                    <NewsSection slug="thu-tuong-tham-malaysia-va-du-hoi-nghi-cap-cao-asean-lan-thu-46" type="tag" limit={30} />
                    <NewsSection slug="ky-hop-thu-9-quoc-hoi-khoa-xv" type="tag" limit={30} />
                    <NewsSection slug="news" type="category" limit={30} tick={1} />
                    <NewsSection slug="political-activities" type="page" child={1} limit={30} />
                    <NewsSection slug="destination" type="page" child={1} limit={30} />
                    <CarouselEvent events={events} />
                    <NewsSection slug="du-lich" type={"category"} child={1} limit={30} />
                </div>
                <div className="w-full">
                    <HappyVietNameSection submissionsServer={submissions}></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="ai-semiconductors" type={"category"} child={1} limit={30} />
                    <NewsSection slug="enterprise" type={"category"} child={2} limit={30} />
                    <NewsSection slug="product" type={"category"} child={1} limit={30} />
                    <NewsSection slug="di-san" type={"category"} child={1} limit={30} />
                    <NewsSection slug="museum" type="page" child={1} limit={30} />
                    <NewsSection slug="figure" type={"category"} child={1} limit={30} />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia></Multimedia>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="data" type={"category"} child={1} limit={30} />
                </div>
                <VietnamStoreIframe />
            </div>
        </LayoutMain>
    );
}
