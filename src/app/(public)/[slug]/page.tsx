import {
    getPostByAuthor,
    getPostByAuthorId,
    getPostByCategories,
    getPostByCategory,
    getPostBySlug,
    getPostByTag,
    getPostByTags,
    getPostByUsers,
    getPostIdBySlug,
    getPostSessionByPostId,
} from "@/modules/pages/get-post";
import { getTagBySlug } from "@/modules/tags/get-tag";
import { notFound } from "next/navigation";
import Layout, { Content } from "antd/es/layout/layout";
import { Header as AntdHeader } from "antd/lib/layout/layout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation/BreadcrumbNavigation";
import { getDateSEO } from "@/utils/dayutils";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain, NewsSection } from "../layout";
import ContentPost from "./ContentPost";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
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
import { IPostSession } from "@/models/post";
import { getLang } from "@/utils/vlang";
import { getSubmissions } from "@/modules/hpvn/get-hpvn";

export async function generateMetadata({
    params: { slug = "" },
    searchParams: { isPreview = "" },
}: {
    params: { slug: string };
    searchParams: { [key: string]: string };
}) {
    if (!slug) {
        return getMetaSeo();
    }

    const postIdDetail = await getPostIdBySlug(slug, isPreview);

    if (!postIdDetail) {
        return notFound();
    }

    let postDetail = await getPostBySlug(slug, isPreview, false);

    if (!postDetail) {
        return notFound();
    }

    if (postIdDetail.tsUpdated != postDetail.tsUpdated) {
        postDetail = await getPostBySlug(slug, isPreview, true);
    }

    if (!postDetail) {
        return notFound();
    }

    const vlang = getLang();

    if (!postDetail) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: postDetail.title,
            description: postDetail?.description,
            image: postDetail?.thumbUrl,
            url: getLinkByLang(slug, vlang),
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

    const postIdDetail = await getPostIdBySlug(slug, isPreview);

    if (!postIdDetail) {
        return notFound();
    }

    let postDetail = await getPostBySlug(slug, isPreview, false);

    if (!postDetail) {
        return notFound();
    }

    const tsOld = postDetail.tsUpdated;

    const isPostOld = postIdDetail.tsUpdated != postDetail.tsUpdated;

    if (isPostOld) {
        postDetail = await getPostBySlug(slug, isPreview, true);
    }

    if (!postDetail) {
        return notFound();
    }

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

    const [postSessionRes, postHerosRes, postImgRes, postsVideoRes, submissionRes] = await Promise.allSettled([
        getPostSessionByPostId(postDetail.id, postDetail.slug, isPreview, ["tag", "category", "author"]),
        getPostByCategories(["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"], 6),
        getPostByCategory("55a162cb88a448e896ffe3eee6d2ecdb", 6),
        getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4),
        getSubmissions(searchHPVN, 0, 100),
    ]);

    const postSessions = postSessionRes.status === "fulfilled" ? postSessionRes.value : {};

    const postHeros = (postHerosRes.status === "fulfilled" ? postHerosRes.value : [])?.sort((a, b) => 0.5 - Math.random()) || [];

    const postImg = (postImgRes.status === "fulfilled" ? postImgRes.value : [])?.sort((a, b) => 0.5 - Math.random()) || [];

    const postsVideo = (postsVideoRes.status === "fulfilled" ? postsVideoRes.value : []) || [];

    const submissions = (submissionRes.status === "fulfilled" ? submissionRes.value || [] : []).sort((_a, _b) => 0.5 - Math.random())?.slice(0, 4);

    return (
        <LayoutMain sidebar={false}>
            <LDJson postDetail={postDetail} />
            <div style= {{display: 'none'}} data-is-old={isPostOld} data-tsId={postIdDetail.tsUpdated} data-tsCur={postDetail.tsUpdated} data-tsOld={tsOld}/>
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
                    <HeroSection posts={postHeros} lazy={true} />
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        {/* <CarouselEvent events={events} /> */}
                        {postSessions?.tag?.length > 0 && <NewsSectionHome posts={postSessions?.tag} type="tag" customName="new.same_tag" />}
                        {postSessions?.category?.length > 0 && (
                            <NewsSectionHome posts={postSessions?.category} type="category" customName="new.same_category" />
                        )}
                        <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                        {postSessions?.author?.length > 0 && <NewsSectionHome posts={postSessions?.author} type="author" customName="new.same_author" />}
                    </div>
                </div>
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postImg} lazy={true} />
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        <NewsSection slug="di-san" type="page" child={1} limit={24} />
                        <NewsSection slug="figure" type="page" child={1} limit={24} />
                        <NewsSection slug="enterprise" type="page" child={1} limit={24} />
                    </div>
                    <div className="w-full ">
                        <Multimedia></Multimedia>
                    </div>
                    <div className="w-full session-width">
                        <NewsSection slug="news" type="page" limit={24} tick={1} />
                        <NewsSection slug="political-activities" type="page" child={1} limit={24} />
                        <NewsSection slug="destination" type="page" child={1} limit={24} />
                        <NewsSection slug="product" type="page" child={1} limit={24} />
                    </div>
                    <div className="w-full ">
                        <HappyVietNameSection submissionsServer={submissions}></HappyVietNameSection>
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
