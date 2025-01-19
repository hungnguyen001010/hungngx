import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategory, getPostByTag, getPostByTags } from "@/modules/pages/get-post";
import React from "react";
import { LayoutMain } from "./layout";
import EventCalendar from "./_components/EventCalendar";
import CarouselEvent from "@/components/client/pages/home/carousel-event";
import { getEvents } from "@/modules/events/get-event";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";

export async function generateMetadata() {
    const slug = "";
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

export default async function Home() {
    const postChinhTri = await getPostByCategory("371cdfb31b1e472c88bf7a121bb908b6", 6);
    const postChinhTriCate = await getCategoryBySlug("chinh-tri");

    const postThoiSu = await getPostByCategory("f285124eca8a4a179f699e77fe3655dd", 6);
    const postThoiSuCate = await getCategoryBySlug("thoi-su");

    const postsFigure = await getPostByCategory("301f71262c72446aa4b29878e421ab4b", 6);
    const postsFigureCate = await getCategoryBySlug("figure");

    const events = await getEvents();

    const postsVideo = await getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4);

    return (
        <LayoutMain hero={true}>
            <div className="w-full flex-center flex-col gap-12">
                <div className="w-full session-width">
                    <CarouselEvent events={events} />
                    <NewsSectionHome categoryInfo={postChinhTriCate} posts={postChinhTri} />
                    <NewsSectionHome categoryInfo={postThoiSuCate} posts={postThoiSu} />
                </div>
                <div className="w-full ">
                    <HappyVietNameSection></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSectionHome categoryInfo={postsFigureCate} posts={postsFigure} />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia></Multimedia>
                </div>
            </div>
        </LayoutMain>
    );
}
