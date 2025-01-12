"use client";
import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getS3URL } from "@/utils/url-utils";
import { Card, Col, Row, Typography } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Slider from "react-slick";

const { Title } = Typography;

const articles = [
    {
        title: "Tác phẩm: Mùa Xuân trên đỉnh Fansipan",
        thumbnail: "https://tinyurl.com/xuantrendinhFan",
    },
    {
        title: "Tác phẩm: Lễ hội đua thuyền chải Lô",
        thumbnail: "https://tinyurl.com/thuyenchailo",
    },
    {
        title: "Tác phẩm: The Artist's Look",
        thumbnail: "https://tinyurl.com/theartistlookpic",
    },
];

const HappyVietNameSection = () => {
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["PHOTO_ALBUM"])?.status;
    const submissions = useSelector((state: RootState) => state.happy.home["PHOTO_ALBUM"])?.submissions;
    const { statusUser, useRedirectPermisson, isMobile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(fetchSubmissionsHomeAsync({ type: "PHOTO_ALBUM", pageSize: 3 }));
    }, [statusUser, dispatch]);

    const loading = !status || status == "init" || status == "loading";

    if (!loading && !submissions) {
        return <div className="w-full h-[200px]"></div>;
    }

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 10000,
    };

    if (isMobile) {
        return (
            <div className="h-[700px] bg-blue-900">
                {/* Header Section */}
                <div className="py-6">
                    <h2 className="text-white text-3xl font-bold text-center">Happy Vietnam</h2>
                </div>

                {/* Main Image Section */}
                <div className="relative">
                    <img
                        src="/images/home-happyvn-main-img.jpg" // Replace with your background image URL
                        alt="Happy VietNam"
                        className="w-full h-[600px] opacity-80 p-2"
                    />
                    {/* Articles Section */}
                    <div className="absolute bottom-0 left-0 w-full text-white p-4 pt-1">
                        <div className="py-3 px-4">
                            <h3 className="text-center text-white text-xl font-bold mb-2 p-2">Tác phẩm Ngày hè</h3>
                            <Slider {...settings}>
                                {submissions?.map((submission, index) => (
                                    <div key={index}>
                                        <Card
                                            hoverable
                                            cover={
                                                <div className="relative">
                                                    <img alt="" src={getS3URL(submission.data?.resourceIds?.[0])} className="w-full h-32 object-cover" />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                                    <div className="absolute bottom-0 w-full text-white text-xs font-bold p-2">{submission.title}</div>
                                                </div>
                                            }
                                            className="shadow-lg bg-transparent"
                                            bodyStyle={{ padding: 0 }}
                                        />
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
    return (
        <div className="h-auto bg-blue-900">
            {/* Header Section */}
            <div className=" py-6">
                <Title level={1} className="text-white text-center font-serif text-3xl">
                    Happy VietNam
                </Title>
            </div>

            {/* Main Image Section */}
            <div className="relative">
                <img
                    src="/images/home-happyvn-main-img.jpg" // Replace with your background image URL
                    alt="Happy VietNam"
                    className="w-full h-auto opacity-80 p-2"
                />
                {/* Articles Section */}
                <div className="absolute bottom-0 left-0 w-full text-white p-4 pt-1">
                    <div className="py-3 px-4">
                        <h3 className="text-center text-white text-2xl font-bold mb-2 p-2">Tác phẩm Ngày hè</h3>
                        <Row gutter={[16, 16]}>
                            {submissions.map((submission, index) => (
                                <Col key={index} xs={24} sm={12} md={8}>
                                    <Card
                                        hoverable
                                        cover={
                                            <div className="relative">
                                                <img alt="" src={getS3URL(submission.data?.resourceIds?.[0])} className="w-full h-32 object-cover" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                                <div className="absolute bottom-0 w-full text-white text-xs font-bold p-2">{submission.title}</div>
                                            </div>
                                        }
                                        className="shadow-lg bg-transparent"
                                        bodyStyle={{ padding: 0 }}
                                    />
                                </Col>
                            ))}
                        </Row>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HappyVietNameSection;
