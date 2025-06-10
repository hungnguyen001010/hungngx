"use client";
import { fetchSubmissionsHomeAsync } from "@/action/happySlice";
import HappyHomeIcon from "@/app/(public)/_components/icon/HappyHomeIcon";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { ISubmission } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { RootState, useAppDispatch } from "@/store/store";
import { getHappyStatic, getLinkAuthor, getS3URL } from "@/utils/url-utils";
import { Card, Col, Row, Typography } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Slider from "react-slick";

const HappyVietNameSection = ({ submissionsServer }: { submissionsServer?: ISubmission[] }) => {
    const hasServer = submissionsServer && submissionsServer.length > 0;
    const dispatch = useAppDispatch();
    const status = useSelector((state: RootState) => state.happy.home["PHOTO"])?.status;
    const submissionClients = useSelector((state: RootState) => state.happy.home["PHOTO"])?.submissions;
    const { statusUser, useRedirectPermisson, isMobile, useOpen, getLink } = useAuth();

    const submissions = hasServer ? submissionsServer : submissionClients;

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        if (!hasServer) {
            dispatch(fetchSubmissionsHomeAsync({ type: "PHOTO", pageSize: 7, eventId: "b947611fcc2f41d28c6770428aae4c67" }));
        }
    }, [statusUser, hasServer, submissionsServer, dispatch]);

    const loading = !hasServer && (!status || status == "init" || status == "loading");

    if (loading || !submissions) {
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
        variableWidth: true,
    };

    if (isMobile) {
        return (
            <div className=" bg-blue-900">
                {/* Header Section */}
                <div className="py-6 flex justify-center">
                    {/* <HappyHomeIcon height={48} /> */}
                    <img
                        loading="lazy"
                        src={getHappyStatic("images/logo-hpvn-colour.png")}
                        alt="Happy Vietnam"
                        className="h-24 cursor-pointer"
                        onClick={() => useOpen(MAP_WEB_DOMAIN.HAPPY, "/", "_blank")}
                    />
                </div>

                {/* Main Image Section */}
                <div className="relative">
                    <img
                        loading="lazy"
                        src={getS3URL(submissions?.[0]?.data?.resources?.[0]?.thumpId)}
                        alt={submissions?.[0]?.title}
                        className="w-full opacity-80 p-2"
                        onClick={() => useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, "_blank")}
                    />
                    {/* Articles Section */}
                    <div className="absolute bottom-0 left-0 w-full text-white p-4 pt-1">
                        <h3 className="text-center font-merr-slice font-bold mb-2 p-2">
                            <a className="v-link" href={getLink(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, "_blank")}>
                                {submissions?.[0]?.title}
                            </a>
                        </h3>
                    </div>
                </div>
                {/* <div>
                    {" "}
                    <Slider {...settings}>
                        {submissions?.slice(1).map((submission, index) => (
                            <div key={index}>
                                <Card
                                    hoverable
                                    cover={
                                        <div className="relative ">
                                            <img
                                                alt={submission?.[index]?.title}
                                                loading="lazy"
                                                src={getS3URL(submission.data?.resources?.[0]?.thumpId)}
                                                className="w-full h-36 object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                            <h3 className="absolute bottom-0 w-full text-white font-merr-body-1 p-2">
                                                <a
                                                    className="v-link"
                                                    href={getLink(MAP_WEB_DOMAIN.SUBMISSION, submission?.submissionId, "_blank")}
                                                    target="_blank"
                                                >
                                                    {submission.title}
                                                </a>
                                            </h3>
                                        </div>
                                    }
                                    className="shadow-lg bg-transparent"
                                    styles={{
                                        body: {
                                            padding: 0,
                                        },
                                    }}
                                />
                            </div>
                        ))}
                    </Slider>
                </div> */}
                <div className="pt-4 pb-6 px-2">
                    <Slider {...settings}>
                        {submissions.slice(1).map((submission, index) => (
                            <div key={index} className="px-1">
                                <div
                                    className="relative rounded-lg overflow-hidden cursor-pointer"
                                    onClick={() => useOpen(MAP_WEB_DOMAIN.SUBMISSION, submission.submissionId, "_blank")}
                                >
                                    <img
                                        src={getS3URL(submission.data?.resources?.[0]?.thumpId)}
                                        alt={submission.title}
                                        className="w-full h-32 object-cover rounded-lg"
                                    />
                                    {/* Overlay gradient + title */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                    <div className="absolute bottom-0 w-full text-white text-sm font-medium px-2 py-1 leading-tight">{submission.title}</div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        );
    }
    return (
        <div className="h-auto bg-blue-900 ">
            {/* Header Section */}
            <div className="w-full flex-center py-6 ">
                <img
                    loading="lazy"
                    src={getHappyStatic("images/logo-hpvn-colour.png")}
                    alt="Happy Vietnam"
                    className="h-24 cursor-pointer"
                    onClick={() => useOpen(MAP_WEB_DOMAIN.HAPPY, "/", "_blank")}
                />
            </div>

            {/* Main Image Section */}
            <div
                className="relative w-full"
                style={{
                    height: "calc(100vh - 142px)",
                }}
            >
                <img
                    loading="lazy"
                    src={getS3URL(submissions?.[0]?.data?.resources?.[0]?.thumpId)}
                    alt={submissions?.[0]?.title}
                    className="w-full h-full opacity-80 p-2 flex-center cursor-pointer"
                    style={{
                        objectFit: "cover",
                    }}
                    onClick={() => useOpen(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, "_blank")}
                />
                {/* Articles Section */}
                <div className="absolute bottom-0 left-0 w-full text-white p-4 pt-1 flex-center">
                    <div className="py-3 px-4 max-w-[1032px] w-[1032px]">
                        <h3 className="text-center text-white font-merr-slice font-bold mb-2 p-2">
                            <a className="v-link" href={getLink(MAP_WEB_DOMAIN.SUBMISSION, submissions?.[0]?.submissionId, "_blank")}>
                                {submissions?.[0]?.title}
                            </a>
                        </h3>
                        <Row gutter={[16, 16]}>
                            {submissions?.slice(1, 4).map((submission, index) => (
                                <Col key={index} xs={24} sm={12} md={8}>
                                    <Card
                                        hoverable
                                        cover={
                                            <div className="relative">
                                                <img
                                                    loading="lazy"
                                                    alt={submission?.[index]?.title}
                                                    src={getS3URL(submission.data?.resources?.[0]?.thumpId)}
                                                    className="w-full h-48 object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75"></div>
                                                <h3 className="absolute bottom-0 w-full font-merr-body-1 p-2">
                                                    <a
                                                        className="text-white"
                                                        href={getLink(MAP_WEB_DOMAIN.SUBMISSION, submission?.submissionId, "_blank")}
                                                        target="_blank"
                                                    >
                                                        {submission.title}
                                                    </a>
                                                </h3>
                                            </div>
                                        }
                                        className="shadow-lg bg-transparent"
                                        styles={{
                                            body: {
                                                padding: 0,
                                            },
                                        }}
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
