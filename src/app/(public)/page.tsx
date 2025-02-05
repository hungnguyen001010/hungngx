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
    if (!postChinhTriCate) {
        return <></>;
    }
    let postChinhTri = null;
    if (listIds && listIds.length > 0) {
        postChinhTri = (await getPostByTags(listIds, 48))?.slice(0, 6);
    } else {
        postChinhTri = await getPostByTag(postChinhTriCate?.tagId, 6);
    }

    return <NewsSectionHome type="tag" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

async function NewsSectionCategory({ slug }: { slug: string }) {
    const postChinhTriCate = await getCategoryBySlug(slug);
    if (!postChinhTriCate) {
        return <></>;
    }
    const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 6);
    return <NewsSectionHome type="category" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
}

async function NewsSectionPage({ slug }: { slug: string }) {
    const postChinhTriCate = await getCategoryBySlug(slug);
    if (!postChinhTriCate) {
        return <></>;
    }
    const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 6);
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
    return <></>;
}

export default async function Home() {
    const events = await getEventTops();

    const postsVideo = await getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4);
    const hero = ["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"];

    return (
        <LayoutMain hero={hero}>
            <div className="v-page">
                <div className="v-container">
                    <CarouselEvent events={events} />
                    <NewsSection
                        slug="tet-at-ty-2025"
                        type="tag"
                        listIds={[
                            "872029ded75f4ec6a868e1f211fac304",
                            "7c9bdd04de12448286fd4b211c667b3a",
                            "37cdbf244897499383740fdbc01da9d5",
                            "5a5b0f28a2e14f4a8ae0235c27e6d7db",
                            "2bf3a08ecad94319b2a162bac7f79df8",
                            "1787860a1fcf4728897a8e80f14356db",
                            "053ddca0149a4ae093bd40e396e28fa2",
                            "ab92dbf912d6411183c56897d5cf34d6",
                            "fc14db33a68d4da4bb76366ed193adc3",
                        ]}
                    />
                    <NewsSection slug="happy-viet-nam-2024" type="tag" />
                    <NewsSection slug="ky-nguyen-vuon-minh" type="tag" />
                    <NewsSection slug="political-activities" type="page" />
                    <NewsSection slug="news" type="category" />
                </div>
                <div className="w-full">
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
