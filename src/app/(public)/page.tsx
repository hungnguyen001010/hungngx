import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategory, getPostByTag, getPostByTags } from "@/modules/pages/get-post";
import React from "react";
import { LayoutMain } from "./layout";
import CarouselEvent from "@/components/client/pages/home/carousel-event";
import { getEvents, getEventTops } from "@/modules/events/get-event";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getTagBySlug } from "@/modules/tags/get-tag";
import { getPageBySlug } from "@/modules/pages/get-page";
import LDJson from "./lgjson";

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

async function NewsSectionTag({ slug, listIds }: { slug: string; listIds?: string[] }) {
    const postChinhTriCate = await getTagBySlug(slug);
    let postChinhTri = null;
    if (listIds && listIds.length > 0) {
        postChinhTri = (await getPostByTags(listIds, 48))?.slice(0, 30);
    } else {
        postChinhTri = await getPostByTag(postChinhTriCate?.tagId, 30);
    }

    return <NewsSectionHome type="tag" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

async function NewsSectionCategory({ slug }: { slug: string }) {
    const postChinhTriCate = await getCategoryBySlug(slug);
    const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 30);
    return <NewsSectionHome type="category" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

async function NewsSectionPage({ slug }: { slug: string }) {
    const postChinhTriCate = await getCategoryBySlug(slug);
    const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 30);
    return <NewsSectionHome type="page" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

async function NewsSection({ slug, type, listIds }: { slug: string; type: string; listIds?: string[] }) {
    if (type == "category") {
        return <NewsSectionCategory slug={slug} />;
    }
    if (type == "page") {
        return <NewsSectionPage slug={slug} />;
    }
    if (type == "tag") {
        return <NewsSectionTag slug={slug} listIds={listIds} />;
    }
    return <div></div>;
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
        <LayoutMain hero={hero} pageSidebar={page?.setting?.sidebar}>
            <LDJson />
            <div className="v-page">
                <div className="v-container">
                    <CarouselEvent events={events} />
                    <NewsSection slug="ky-nguyen-vuon-minh" type="tag" />
                    <NewsSection slug="news" type="category" />
                    <NewsSection slug="political-activities" type="page" />
                </div>
                <div className="w-full">
                    <HappyVietNameSection></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="ai-semiconductors" type="category" />
                    <NewsSection slug="destination" type="page" />
                    <NewsSection slug="enteprise" type="page" />
                    <NewsSection slug="product" type="category" />
                    <NewsSection slug="di-san" type="category" />
                    {/* <NewsSection slug="education" type="category" /> */}
                    <NewsSection slug="figure" type="category" />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia></Multimedia>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="data" type="category" />
                </div>
            </div>
        </LayoutMain>
    );
}
