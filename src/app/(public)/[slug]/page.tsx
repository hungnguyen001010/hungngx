import { getPostBySlug } from "@/modules/pages/get-post";
import { notFound } from "next/navigation";
import Layout, { Content } from "antd/es/layout/layout";
import { Header as AntdHeader } from "antd/lib/layout/layout";
import BreadcrumbNavigation from "@/components/BreadcrumbNavigation/BreadcrumbNavigation";
import TagSection from "./TagSection";
import { formatDate } from "@/utils/dayutils";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../layout";
import AuthorPost from "./AuthorPost";
import ContentPost from "./ContentPost";
import { getS3URL } from "@/utils/url-utils";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const postDetail = await getPostBySlug(slug);

    if (!postDetail) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo({
        title: postDetail?.meta?.title || postDetail.title,
        description: postDetail?.meta?.destination || postDetail?.description,
        image: getS3URL(postDetail?.meta?.image || postDetail?.thumbUrl)
    });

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
            </div>
        </LayoutMain>
    );
}
