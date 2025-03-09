import {
    getPostByAuthor,
    getPostByAuthorId,
    getPostByCategories,
    getPostByCategory,
    getPostBySlug,
    getPostByTag,
    getPostByTags,
    getPostByUsers,
} from "@/modules/pages/get-post";
import { getTagBySlug } from "@/modules/tags/get-tag";
import { notFound } from "next/navigation";
import Layout, { Content } from "antd/es/layout/layout";
import { Header as AntdHeader } from "antd/lib/layout/layout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation/BreadcrumbNavigation";
import { getDateSEO } from "@/utils/dayutils";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../layout";
import ContentPost from "./ContentPost";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import HeroSection from "@/layouts/original/components/HeroSection/HeroSection";
import CarouselEvent from "@/components/client/pages/home/carousel-event";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getEventTops } from "@/modules/events/get-event";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import "./page.css";
import { META_DATA, PUBLIC_DOMAIN_BASE } from "@/common/constant";
import LDJson from "./lgjson";
import TitlePost from "./TitlePost";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const postDetail = await getPostBySlug(slug);

    if (!postDetail) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: postDetail.title,
            description: postDetail?.description,
            image: postDetail?.thumbUrl,
            url: getLinkVietnamPage(slug),
            keywords: postDetail?.tags?.map(e => e.label).join(","),
            type: "article",
            other: {
                "article:published_time": getDateSEO(postDetail?.tsPublished),
                "article:modified_time": getDateSEO(postDetail?.tsUpdated),
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
            ...postDetail?.categories?.map(e => {
                return { "article:section": e.label };
            })?.[0],
        },
        postDetail?.meta,
        {
            authors: {
                name: postDetail.tsUpdated != postDetail.tsCreated ? META_DATA.siteName : postDetail?.author?.displayName,
            },
        },
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({
    params: { slug = "" },
    searchParams: { isPreview = "" },
}: {
    params: { slug: string };
    searchParams: { [key: string]: string };
}) {
    if (!slug) {
        return notFound();
    }

    const postDetail = await getPostBySlug(slug, isPreview, ["tag", "category", "author"]);

    if (!postDetail) {
        return notFound();
    }

    const [postHerosRes, postImgRes, postsVideoRes] = await Promise.allSettled([
        getPostByCategories(["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"], 6),
        getPostByCategory("55a162cb88a448e896ffe3eee6d2ecdb", 6),
        getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4),
    ]);

    const postHeros = (postHerosRes.status === "fulfilled" ? postHerosRes.value : [])?.sort((a, b) => 0.5 - Math.random()) || [];

    const postImg = (postImgRes.status === "fulfilled" ? postImgRes.value : [])?.sort((a, b) => 0.5 - Math.random()) || [];

    const postsVideo = (postsVideoRes.status === "fulfilled" ? postsVideoRes.value : []) || [];

    async function NewsSectionTag({ slug, listIds }: { slug: string; listIds?: string[] }) {
        const postChinhTriCate = await getTagBySlug(slug);
        let postChinhTri = null;
        if (listIds && listIds.length > 0) {
            postChinhTri = (await getPostByTags(listIds, 48))?.slice(0, 24);
        } else {
            postChinhTri = await getPostByTag(postChinhTriCate?.tagId, 24);
        }

        return <NewsSectionHome type="tag" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
    }

    async function NewsSectionCategory({ slug }: { slug: string }) {
        const postChinhTriCate = await getCategoryBySlug(slug);
        const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 24);
        return <NewsSectionHome type="category" categoryInfo={postChinhTriCate} posts={postChinhTri} />;
    }

    async function NewsSectionPage({ slug }: { slug: string }) {
        const postChinhTriCate = await getCategoryBySlug(slug);
        const postChinhTri = await getPostByCategory(postChinhTriCate?.categoryId, 24);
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

    return (
        <LayoutMain sidebar={false}>
            <LDJson postDetail={postDetail} />
            <div className="w-full">
                <div style={{ maxWidth: "760px", margin: "0px auto" }}>
                    <Layout
                        className="mt-6"
                        style={{
                            background: "white",
                        }}
                    >
                        <div className="w-full flex-center">
                            <div className="container post-detail-container">
                                <BreadcrumbNavigation category={postDetail.categories?.[0]} />
                                <AntdHeader className="bg-white mt-4 px-0 h-full">
                                    <TitlePost postDetail={postDetail} />
                                </AntdHeader>
                                <Content>
                                    <ContentPost postDetail={postDetail} />
                                </Content>
                            </div>
                        </div>
                    </Layout>
                </div>
                {/* {page.layout.content.map((content) => {
                    return (<NewsSection key={content.id} blockLayout={content} tags={page.tags} categories={page.categories} users={page.authors} />)
                })} */}
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postHeros} lazy={true}/>
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        {/* <CarouselEvent events={events} /> */}
                        {postDetail?.sessions?.tag?.length > 0 && <NewsSectionHome posts={postDetail?.sessions?.tag} type="tag" customName="new.same_tag" />}
                        {postDetail?.sessions?.category?.length > 0 && (
                            <NewsSectionHome posts={postDetail?.sessions?.category} type="category" customName="new.same_category" />
                        )}
                        <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                        {postDetail?.sessions?.author?.length > 0 && (
                            <NewsSectionHome posts={postDetail?.sessions?.author} type="author" customName="new.same_author" />
                        )}
                    </div>
                </div>
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postImg} lazy={true} />
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        <NewsSection slug="di-san" type="category" />
                        <NewsSection slug="figure" type="category" />
                        <NewsSection slug="enterprise" type="page" />
                    </div>
                    <div className="w-full ">
                        <Multimedia></Multimedia>
                    </div>
                    <div className="w-full session-width">
                        <NewsSection slug="news" type="category" />
                        <NewsSection slug="political-activities" type="page" />
                        <NewsSection slug="destination" type="page" />
                        <NewsSection slug="product" type="category" />
                    </div>
                    <div className="w-full ">
                        <HappyVietNameSection></HappyVietNameSection>
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
