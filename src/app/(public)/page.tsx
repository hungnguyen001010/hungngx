import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategory, getPostByCategoryAndChild, getPostByTag, getPostByTagAndChild, getPostByTags } from "@/modules/pages/get-post";
import React from "react";
import { LayoutMain } from "./layout";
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
import { BannerHappy, BannerTLS } from "@/layouts/original/components/BannerHappy";
import { promiseResultOject } from "@/utils/promise-utils";
import { getCustomBanner } from "@/modules/customBanner/get-customBanner";
import HomeSections from "@/components/CustomSection/HomeSection";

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
        reason: "page",
        text: "",
        home: 1,
        random: new Date().getTime() / 300000,
        location: "",
    };
    const [
        pageRes,
        eventsRes,
        postsVideoRes,
        submissionRes,
        mutilMediaRes,
        quocHoiRes,
        hoiChoRes,
        congUocRes,
        aiSemiconductorsRes,
        vietnam3dRes,
        diSanRes,
        figureRes,
        enterpriseRes,
        newRes,
        politicalRes,
        destinationRes,
        productRes,
        museumRes,
        dulichRes,
        dataRes,
    ] = await Promise.allSettled([
        getPageBySlug("home"),
        getEventTops(),
        getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4),
        getSubmissions(searchHPVN, 0, 48),
        getPostByCategoryAndChild("0599256757e84a2b9506a0d7367f24a2", 6, 1, 0, 1), // mutil-media
        getPostByTagAndChild("9b9b0b1578124c9195e441c458129b3d", 30), // ky-hop-lan-thu-10-quoc-hoi-khoa-xv
        getPostByTagAndChild("61f10f86a4484c4b8e7535b57b6fdd80", 30), // ngay-van-hoa-the-gioi-tai-ha-noi
        getPostByTagAndChild("4d0979a71fad47d7a11af120e9033485", 30), // cong-uoc-ha-noi
        getPostByCategoryAndChild("0151cf05aec84765bfbe4c7d782add99", 30, 1, 0), // ai-semiconductors
        getPostByCategoryAndChild("7b9a9454700d43b39f36776104433bf8", 30, 1, 0), // vietnam-3d
        getPostByCategoryAndChild("603be883309d42d7864caec1dce82806", 30, 1, 0), // di-san
        getPostByCategoryAndChild("301f71262c72446aa4b29878e421ab4b", 30, 1, 0), // figure
        getPostByCategoryAndChild("eed54b2d4bf9474b8005b2e29f43f3be", 30, 2, 0), // enterprise
        getPostByCategoryAndChild("a3fbc08eae814f6bab4ddc7937e226c8", 30, 0, 1), // news
        getPostByCategoryAndChild("19c829e9f67041babe118e5dee0a0a36", 30, 1, 0), // political-activities
        getPostByCategoryAndChild("8f5303a8073b467786b98979a699e512", 30, 1, 0), // destination
        getPostByCategoryAndChild("0d72efe7b35140c68f9e6014e481b4e1", 30, 1, 0), // product
        getPostByCategoryAndChild("ef770f4aa2e34a8b9b18f71f08d67e15", 30, 1, 0), // museum
        getPostByCategoryAndChild("c1a74b80ba4c436b9c2a17db039fa6b5", 30, 1, 0), //du-lich
        getPostByCategoryAndChild("78263ede437c4220ada0898e1fda5c8d", 30, 1, 0), //data
    ]);
    // search: ISubmissionSearch, page: number, pageSize: number
    const events = eventsRes.status === "fulfilled" ? eventsRes.value : null;

    const page = promiseResultOject(pageRes);

    const postsVideo = postsVideoRes.status === "fulfilled" ? postsVideoRes.value : null;

    const submissions = (submissionRes.status === "fulfilled" ? submissionRes.value || [] : []).sort((_a, _b) => 0.5 - Math.random())?.slice(0, 7);

    const postMutilMedia = promiseResultOject(mutilMediaRes)?.listNewsPage || [];

    const postQuocHoi = promiseResultOject(quocHoiRes);
    const postHoiCho = promiseResultOject(hoiChoRes);
    const postCongUoc = promiseResultOject(congUocRes);

    const postAiSemiconductors = promiseResultOject(aiSemiconductorsRes);
    const postVietnam3d = promiseResultOject(vietnam3dRes);

    const postDiSan = promiseResultOject(diSanRes);
    const postFigure = promiseResultOject(figureRes);
    const postEnterprise = promiseResultOject(enterpriseRes);
    const postNews = promiseResultOject(newRes);
    const postPolitical = promiseResultOject(politicalRes);
    const postDestination = promiseResultOject(destinationRes);
    const postProduct = promiseResultOject(productRes);
    const postMuseum = promiseResultOject(museumRes);
    const postDulich = promiseResultOject(dulichRes);
    const postData = promiseResultOject(dataRes);

    const hero = ["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"];
    const templateHome = await getCustomBanner();
    return (
        <LayoutMain hero={hero} tick={1} pageSidebar={page?.setting?.sidebar}>
            <LDJson />
            <div className="v-page">
                <div className="v-container">
                    <div className="text-center pt-4 lg:pt-10 pb-10 md:pb-14">
                        <h1 className="text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{page?.title}</h1>
                        <h2 className="font-merr-body-1 px-4 md:px-20 lg:px-60 cinfo">{page?.description}</h2>
                    </div>
                    {/* <BannerTLS /> */}
                    <HomeSections templateHome={templateHome} />
                    <NewsSectionHome type="tag" categoryInfo={postQuocHoi?.tag} posts={postQuocHoi?.listNewsPage || []} />
                    <NewsSectionHome type="tag" categoryInfo={postHoiCho?.tag} posts={postHoiCho?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postNews?.category} posts={postNews?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postPolitical?.category} posts={postPolitical?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postDestination?.category} posts={postDestination?.listNewsPage || []} />
                    <CarouselEvent events={events} />
                    <NewsSectionHome type="page" categoryInfo={postDulich?.category} posts={postDulich?.listNewsPage || []} />
                </div>
                <div className="w-full">
                    <HappyVietNameSection submissionsServer={submissions}></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSectionHome type="category" categoryInfo={postAiSemiconductors?.category} posts={postAiSemiconductors?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postEnterprise?.category} posts={postEnterprise?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postProduct?.category} posts={postProduct?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postDiSan?.category} posts={postDiSan?.listNewsPage || []} />
                    <NewsSectionHome type="category" categoryInfo={postVietnam3d?.category} posts={postVietnam3d?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postMuseum?.category} posts={postMuseum?.listNewsPage || []} />
                    <NewsSectionHome type="page" categoryInfo={postFigure?.category} posts={postFigure?.listNewsPage || []} />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia posts={postMutilMedia} />
                </div>
                <div className="w-full session-width">
                    <NewsSectionHome type="page" categoryInfo={postData?.category} posts={postData?.listNewsPage || []} />
                </div>
            </div>
        </LayoutMain>
    );
}
