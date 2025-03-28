"use client";

import React, { useEffect } from "react";
import { Layout, Typography, Row, Col, Card, Button } from "antd";
import { Link } from "react-router-dom";
import { RightOutlined } from "@ant-design/icons";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { IHpvnEvent } from "@/models/hpvn";
import { fetchPostsByCategoryIdAsync, fetchPostsByTagIdAsync } from "@/action/postSlice";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { formatDate } from "@/utils/dayutils";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import PostPage from "./PostPageNews";

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;
const { Meta } = Card;

const HappyVietNamNews = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();

    const posts = useSelector((state: RootState) => state.posts.posts);
    const status = useSelector((state: RootState) => state.posts.status);
    const { t, useOpen, isMobile, getLink } = useAuth();
    useEffect(() => {
        dispatch(fetchPostsByCategoryIdAsync({ categoryId: happyEvent.categoryId, page: 0, pageSize: 3, more: false }));
    }, [dispatch, happyEvent.categoryId]);

    if (status == "loading" || status == "init") {
        return <React.Fragment></React.Fragment>;
    }

    const hardCode =
        "Cuộc thi ảnh và video mang tên “Việt Nam Hạnh phúc - Happy Vietnam " +
        happyEvent.name +
        "”" +
        "do Bộ Thông tin và Truyền thông cùng với Hội Nghệ sĩ Nhiếp ảnh Cuộc thi ảnh " +
        "và video mang tên “Việt Nam Hạnh phúc - Happy Vietnam " +
        happyEvent.name +
        "” do Bộ Thông tin và Truyền thông cùng với Hội Nghệ sĩ Nhiếp ảnh";

    return (
        <div className="w-full bg-[#EFF6FF] flex-center flex-col">
            <div className="w-full max-w-[1224px] flex-center flex-col">
                <Layout className="py-10 px-4 flex flex-col gap-6 bg-[#EFF6FF]">
                    <Header className="bg-[#EFF6FF] px-0 flex flex-col gap-2 h-full">
                        <h1 className="font-merr-h1 text-[#142A6C] mb-0">Happy Vietnam news</h1>
                        <p className="finter-body-1-happy mb-0" suppressHydrationWarning>
                            Thời hạn nộp tác phẩm: {formatDate(happyEvent.tsEnd, "", true)}
                        </p>
                    </Header>
                    <Content className="">
                        <Row gutter={24}>
                            {posts.map((post, index) => (
                                <Col xs={24} sm={8} md={8} lg={8} key={index} style={{ marginBottom: "40px" }}>
                                    <Card
                                        bordered={false}
                                        cover={
                                            <img
                                                loading="lazy"
                                                alt={post.title}
                                                src={post.thumbUrl}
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
                                                    <a className="v-link-title" title={post.title} href={getLink(MAP_WEB_DOMAIN.POST, post.slug)}>
                                                        {post.title}
                                                    </a>
                                                </h3>
                                            }
                                            description={
                                                <div className="w-full overflow-hidden text-gray-600 font-inter-body-2 max-h-[54px] ">
                                                    {post.description || hardCode}
                                                </div>
                                            }
                                        />
                                    </Card>
                                </Col>
                            ))}
                            <Col xs={24} style={{ marginBottom: "12px" }}>
                                {/* <Button className="" onClick={() => useOpen(MAP_WEB_DOMAIN.HAPPY_NEW, "", "_blank")}>
                                    {t("share.seen_more")}
                                </Button> */}
                                <Button
                                    color="primary"
                                    variant="filled"
                                    onClick={() => useOpen(MAP_WEB_DOMAIN.HAPPY_NEW, "", "_blank")}
                                    className="px-4 py-2 rounded-md flex mx-auto justify-center"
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

export default HappyVietNamNews;
