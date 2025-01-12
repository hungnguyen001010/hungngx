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
export default async function Home() {
    const postChinhTri = await getPostByCategory("371cdfb31b1e472c88bf7a121bb908b6", 6);
    const postChinhTriCate = await getCategoryBySlug("chinh-tri");

    const postThoiSu = await getPostByCategory("f285124eca8a4a179f699e77fe3655dd", 6);
    const postThoiSuCate = await getCategoryBySlug("thoi-su");

    const postsFigure = await getPostByCategory("301f71262c72446aa4b29878e421ab4b", 6);
    const postsFigureCate = await getCategoryBySlug("figure");

    const events = await getEvents();

    return (
        <LayoutMain hero={true}>
            <div className="w-full flex-center">
                <div className="w-full session-width">
                    <CarouselEvent events={events} />
                    <NewsSectionHome categoryInfo={postChinhTriCate} posts={postChinhTri} />
                    <NewsSectionHome categoryInfo={postThoiSuCate} posts={postThoiSu} />
                    <HappyVietNameSection></HappyVietNameSection>
                    {/* <NewsSectionHome title="Figure" /> */}
                    <NewsSectionHome categoryInfo={postsFigureCate} posts={postsFigure} />
                    <HomeVideoGallery></HomeVideoGallery>
                    {/* <Multimedia></Multimedia> */}
                </div>
            </div>
        </LayoutMain>
    );
}
