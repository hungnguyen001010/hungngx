"use client";

import LoadingData from "@/components/LoadingData";
import { getPostsByCategory } from "@/modules/pages/get-post-client";
import { Layout, Typography, Row, Col, Card, Button } from "antd";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
const { Header, Content } = Layout;
const { Meta } = Card;

const HappyFest = () => {
    const { t, useOpen, isMobile, getLink } = useAuth();
    const CategoryId = "baed4d7bfafd4162b40728e2e7ce8c3e";
    const CategorySlug = "happyfest";

    const { data, isLoading, isError } = useQuery({
        queryKey: ["happyFest"],
        queryFn: () =>
            getPostsByCategory(
                CategoryId, // categoryId
                0, // type
                0, // page
                3, // pageSize
                undefined, // destinationId
                1, // child
            ),
    });

    if (isLoading) {
        return <LoadingData />;
    }

    if (isError) return null;

    const posts = data ?? [];

    if (posts.length === 0) return null;

    return (
        <div className="w-full bg-[#EFF6FF] flex-center flex-col">
            <div className="w-full max-w-[1224px] flex-center flex-col">
                <Layout className="pt-10 px-4 flex flex-col gap-6 bg-[#EFF6FF]">
                    <Header className="bg-[#EFF6FF] px-0 flex flex-col gap-2 h-full">
                        <h2 className="font-merr-h1 text-[#142A6C] mb-0 cursor-pointer" onClick={() => useOpen(MAP_WEB_DOMAIN.VIETNAM, CategorySlug, "_blank")}>
                            Vietnam Happy Fest 2025
                        </h2>
                    </Header>
                    <Content>
                        <Row gutter={24}>
                            {posts.map((post, index) => (
                                <Col xs={24} sm={8} md={8} lg={8} key={index} style={{ marginBottom: "40px" }}>
                                    <Card
                                        cover={
                                            <img
                                                loading="lazy"
                                                alt={post?.title}
                                                src={post?.thumbUrl}
                                                className={`w-full object-cover cursor-pointer rounded-[4px] ${isMobile ? "h-[193px]" : "h-[228px]"} `}
                                            />
                                        }
                                        onClick={() => {
                                            useOpen(MAP_WEB_DOMAIN.POST, post?.slug, "_self");
                                        }}
                                        style={{
                                            boxShadow: "none",
                                            cursor: "pointer",
                                        }}
                                        styles={{
                                            body: {
                                                background: "#EFF6FF",
                                                border: "none",
                                                padding: "8px 0px 0px 0px",
                                            },
                                        }}
                                    >
                                        <Meta
                                            title={
                                                <h3
                                                    className="max-w-[100vw] font-inter-body-2-trong cursor-pointer v-link-title overflow-hidden mb-0"
                                                    style={{ maxHeight: "44px", whiteSpace: "normal", textOverflow: "ellipsis" }}
                                                >
                                                    <a className="v-link-title" title={post?.title} href={getLink(MAP_WEB_DOMAIN.POST, post.slug)}>
                                                        {post?.title}
                                                    </a>
                                                </h3>
                                            }
                                            description={
                                                <div className="w-full overflow-hidden text-gray-600 font-inter-body-2 max-h-[54px] ">{post?.description}</div>
                                            }
                                        />
                                    </Card>
                                </Col>
                            ))}
                            <Col xs={24} style={{ marginBottom: "12px" }}>
                                <Button
                                    color="primary"
                                    variant="filled"
                                    className="px-4 py-2 rounded-md flex mx-auto justify-center"
                                    onClick={() => useOpen(MAP_WEB_DOMAIN.VIETNAM, CategorySlug, "_blank")}
                                >
                                    {t("share.seen_more")}
                                </Button>
                            </Col>
                        </Row>
                    </Content>
                </Layout>
            </div>
        </div>
    );
};

export default HappyFest;
