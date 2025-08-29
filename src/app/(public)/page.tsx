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
        eventId: "b947611fcc2f41d28c6770428aae4c67",
        type: "PHOTO",
        sort: "random",
        order: "desc",
        text: "",
        home: 1,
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

    const submissions = (submissionRes.status === "fulfilled" ? submissionRes.value || [] : []).sort((_a, _b) => 0.5 - Math.random())?.slice(0, 7);

    const hero = ["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"];

    return (
        <LayoutMain hero={hero} tick={1} pageSidebar={page?.setting?.sidebar}>
            <LDJson />
            <div className="v-page">
                <div className="v-container">
                    <div className="text-center pt-4 lg:pt-10 pb-10 md:pb-14">
                        <h1 className="text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{page?.title}</h1>
                        <h2 className="font-merr-body-1 px-4 md:px-20 lg:px-60 cinfo">{page?.description}</h2>
                    </div>
                    <BannerHappy />
                    <NewsSection slug="trien-lam-thanh-tuu-kinh-te-xa-hoi-nhan-dip-ky-niem-80-nam-quoc-khanh-02-9" type="tag" limit={30} />
                    <NewsSection slug="quoc-khanh-2-9" type="tag" limit={30} />
                    <NewsSection slug="80-nam-ngay-truyen-thong-nganh-van-hoa" type="tag" limit={30} />
                    <NewsSection slug="diem-chuan-dai-hoc" type="tag" limit={30} />
                    <NewsSection slug="news" type="page" limit={30} tick={1} />
                    <NewsSection slug="political-activities" type="page" child={1} limit={30} />
                    <NewsSection slug="destination" type="page" child={1} limit={30} />
                    <CarouselEvent events={events} />
                    <NewsSection slug="du-lich" type="page" child={1} limit={30} />
                </div>
                <div className="w-full">
                    <HappyVietNameSection submissionsServer={submissions}></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="ai-semiconductors" type={"category"} child={1} limit={30} />
                    <NewsSection slug="enterprise" type="page" child={2} limit={30} />
                    <NewsSection slug="product" type="page" child={1} limit={30} />
                    <NewsSection slug="di-san" type="page" child={1} limit={30} />
                    <NewsSection slug="vietnam-3d" type="category" child={1} limit={30} />
                    <NewsSection slug="museum" type="page" child={1} limit={30} />
                    <NewsSection slug="figure" type="page" child={1} limit={30} />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia></Multimedia>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="data" type="page" child={1} limit={30} />
                </div>
            </div>
        </LayoutMain>
    );
}
