import { getPostByAuthor, getPostByCategories, getPostByCategory, getPostBySlug, getPostByTag, getPostByTags, getPostByUsers } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import Layout, { Content } from "antd/es/layout/layout";
import { Header as AntdHeader } from "antd/lib/layout/layout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation/BreadcrumbNavigation";
import TagSection from "./TagSection";
import { formatDate, getDateSEO } from "@/utils/dayutils";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../layout";
import AuthorPost from "./AuthorPost";
import ContentPost from "./ContentPost";
import { getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import HeroSection from "@/layouts/original/components/HeroSection/HeroSection";
import CarouselEvent from "@/components/client/pages/home/carousel-event";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getEvents } from "@/modules/events/get-event";
import { getCategoryBySlug } from "@/modules/categories/get-category";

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
            type: "article",
            other: {
                "article:published_time": getDateSEO(postDetail?.tsPublished),
                "article:modified_time": getDateSEO(postDetail?.tsUpdated),
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
        },
        postDetail?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return notFound();
    }

    const postDetail = await getPostBySlug(slug);

    if (!postDetail) {
        return notFound();
    }

    const postHeros = await getPostByCategories(["0599256757e84a2b9506a0d7367f24a2", "a06d17f7097845f99f398a3072c3c1fd"], 6);
    const events = await getEvents();

    const postsFigure = await getPostByCategory("301f71262c72446aa4b29878e421ab4b", 6);
    const postsFigureCate = await getCategoryBySlug("figure");
    const postsVideo = await getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4);

    const postByCate = await getPostByCategories(postDetail?.categories?.map(e => e?.categoryId || "").filter(e => e) || [], 6);
    const postByTag = await getPostByTags(postDetail?.tags?.map(e => e?.tagId || "").filter(e => e) || [], 6);
    const postByAuthor = await getPostByAuthor(postDetail?.author?.userName, 6);

    return (
        <LayoutMain sidebar={false}>
            <div className="w-full">
                <div style={{ maxWidth: "760px", margin: "0px auto" }}>
                    <Layout
                        className="mt-6"
                        style={{
                            background: "white",
                        }}
                    >
                        <div className="w-full flex-center">
                            <div className="mt-5 ml-5 mr-5 container mx-auto w-[760px] max-w-[760px]">
                                <BreadcrumbNavigation categories={postDetail.categories} />
                                <AntdHeader className="bg-white mt-4 pl-0 h-full">
                                    <div className="container mx-auto">
                                        <h1 className="text-3xl text-gray-900 font-bold mb-4 font-merr-H1">{postDetail.title}</h1>
                                        {postDetail.description ? (
                                            <h3 className="text-3xl text-gray-800 mb-4 font-merr-H3">{postDetail.description}</h3>
                                        ) : (
                                            <></>
                                        )}
                                        <AuthorPost postDetail={postDetail} />
                                    </div>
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
                <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">
                    <HeroSection posts={postHeros} />
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        <CarouselEvent events={events} />
                        {postByTag.length > 0 && <NewsSectionHome posts={postByTag} customName="Cùng chủ đề" />}
                        {postByCate.length > 0 && <NewsSectionHome posts={postByCate} customName="Cùng chuyên mục" />}
                        <NewsSectionHome posts={postByAuthor} customName="Cùng tác giả" />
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
            </div>
        </LayoutMain>
    );
}
