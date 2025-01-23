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
    const { t, useOpen } = useAuth();
    useEffect(() => {
        dispatch(fetchPostsByTagIdAsync({ tagId: happyEvent.categoryId, page: 0, pageSize: 3, more: false }));
    }, [dispatch, happyEvent.categoryId]);

    if (status == "loading" || status == "init") {
        return <React.Fragment></React.Fragment>;
    }

    const hardCode =
        "Cuộc thi ảnh và video mang tên “Việt Nam Hạnh phúc - Happy Vietnam 2024”" +
        "do Bộ Thông tin và Truyền thông cùng với Hội Nghệ sĩ Nhiếp ảnh Cuộc thi ảnh " +
        "và video mang tên “Việt Nam Hạnh phúc - Happy Vietnam 2024” do Bộ Thông tin và Truyền thông cùng với Hội Nghệ sĩ Nhiếp ảnh";

    return (
        <Layout className="bg-[#EFF6FF]">
            <Header className="bg-[#EFF6FF] px-4 py-0">
                <Title level={2} className="text-[#142A6C]">
                    Happy Vietnam news
                </Title>
                <div className="flex justify-between">
                    <Paragraph className="flex">Thời hạn nộp tác phẩm: {formatDate(happyEvent.tsEnd, "DD/MM/YYYY", true)}</Paragraph>
                    <Button className="text-primary bg-[#EFF6FF] flex border-none" onClick={() => useOpen(MAP_WEB_DOMAIN.HAPPY_NEW, "", "_blank")}>
                        {t("share.seen_more")}
                        <RightOutlined className="w-5 h-5" />
                    </Button>
                </div>
            </Header>
            <Content className="p-4 mt-1">
                <Row gutter={24}>
                    {posts.map((post, index) => (
                        <Col xs={24} sm={8} md={8} lg={8} key={index} style={{ marginBottom: "12px" }}>
                            <Card hoverable cover={<img loading="lazy" alt={post.title} src={post.thumbUrl} />}
                                onClick={()=> {
                                    useOpen(MAP_WEB_DOMAIN.POST, post?.slug, "_self");
                                }}
                            >
                                <Meta title={post.title} description={post.description || hardCode} 
                                />
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Content>
        </Layout>
    );
};

export default HappyVietNamNews;
