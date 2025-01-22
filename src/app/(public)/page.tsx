import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getPostByCategory, getPostByTag, getPostByTags } from "@/modules/pages/get-post";
import React from "react";
import { LayoutMain } from "./layout";
import CarouselEvent from "@/components/client/pages/home/carousel-event";
import { getEvents } from "@/modules/events/get-event";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkVietnamPage } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getTagBySlug } from "@/modules/tags/get-tag";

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

export async function NewsSectionTag({ slug }: { slug: string }) {
    const postChinhTriCate = await getTagBySlug(slug);
    if (!postChinhTriCate) {
        return <></>;
    }
    const postChinhTri = await getPostByTag(postChinhTriCate?.tagId, 6);
    return <NewsSectionHome type="tag" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

export async function NewsSectionCategory({ slug }: { slug: string }) {
    const postChinhTriCate = await getCategoryBySlug(slug);
    if (!postChinhTriCate) {
        return <></>;
    }
    const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 6);
    return <NewsSectionHome type="category" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

export async function NewsSectionPage({ slug }: { slug: string }) {
    const postChinhTriCate = await getCategoryBySlug(slug);
    if (!postChinhTriCate) {
        return <></>;
    }
    const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 6);
    return <NewsSectionHome type="page" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

export async function NewsSection({ slug, type }: { slug: string; type: string }) {
    if (type == "category") {
        return <NewsSectionCategory slug={slug} />;
    }
    if (type == "page") {
        return <NewsSectionPage slug={slug} />;
    }
    if (type == "tag") {
        return <NewsSectionTag slug={slug} />;
    }
    return <></>;
}

export default async function Home() {
    const events = await getEvents();

    const postsVideo = await getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4);

    return (
        <LayoutMain hero={true}>
            <div className="w-full flex-center flex-col gap-12">
                <div className="w-full session-width">
                    <CarouselEvent events={events} />
                    <NewsSection slug="happy-viet-nam-2024" type="tag" />
                    <NewsSection slug="ky-nguyen-vuon-minh" type="category" />
                    <NewsSection slug="political-activities" type="page" />
                    <NewsSection slug="news" type="category" />
                </div>
                <div className="w-full ">
                    <HappyVietNameSection></HappyVietNameSection>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="destination" type="page" />
                    <NewsSection slug="enteprise" type="page" />
                    <NewsSection slug="data" type="category" />
                    <NewsSection slug="figure" type="page" />
                    <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                </div>
                <div className="w-full ">
                    <Multimedia></Multimedia>
                </div>
                <div className="w-full session-width">
                    <NewsSection slug="van-hoa-xa-hoi" type="category" />
                    <NewsSection slug="du-lich" type="category" />
                    <NewsSection slug="the-thao" type="category" />
                    <NewsSection slug="nhan-quyen" type="category" />
                    <NewsSection slug="bien-gioi-lanh-tho" type="category" />
                </div>
            </div>
        </LayoutMain>
    );
}
