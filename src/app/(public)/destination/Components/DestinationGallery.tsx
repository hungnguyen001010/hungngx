"use client";

import { Col, Row, Select, Typography } from "antd";
import React from "react";
import LinkHref from "@/components/LinkHref";
import { IAuthor } from "@/models/author";
import { getS3URL } from "@/utils/url-utils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import { LOCATION_OPTIONS } from "@/common/options";

export interface IDestinationGalleryProps {
    galleyDatas: IAuthor[];
    galleryTitle?: string;
    columnInRow?: number;
}

const ImageWithTextForward = ({ thumbnail, title, slug }) => {
    const { useOpen } = useAuth();

    return (
        <div
            className="hover:shadow-lg bg-transparent h-72 relative rounded-md overflow-hidden"
            style={{
                background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.8) 100%)",
            }}
            onClick={() => {
                useOpen(MAP_WEB_DOMAIN.DESTINATION, slug, "_self");
            }}
        >
            <img loading="lazy" alt="thumbnail" src={thumbnail} className="w-full h-full object-cover opacity-80" />
            <div className="absolute flex-center bottom-0 w-full text-white py-5 font-merr-body-2">{title}</div>
        </div>
    );
};

const DestinationGallery: React.FC<IDestinationGalleryProps> = ({ galleyDatas, galleryTitle, columnInRow }) => {
    const getColSpan = () => {
        switch (columnInRow) {
            case 2:
                return { xs: 24, sm: 12, md: 12, lg: 12, xl: 12 };
            case 3:
                return { xs: 24, sm: 12, md: 8, lg: 8, xl: 8 };
            case 4:
                return { xs: 24, sm: 12, md: 6, lg: 6, xl: 6 };
            case 5:
                return { xs: 24, sm: 12, md: 4.8, lg: 4.8, xl: 4.8 };
            case 6:
                return { xs: 24, sm: 12, md: 4, lg: 4, xl: 4 };
            default:
                return { xs: 24, sm: 12, md: 8, lg: 8, xl: 8 }; // Default to 3 columns
        }
    };

    const colSpan = getColSpan();
    const { isMobile } = useAuth();

    return (
        <div className="w-full bg-white container mx-auto py-8" style={{}}>
            <div className={`w-full ${isMobile ? "flex-col mb-4" : "flex-row flex-justify-between"}`}>
                <Typography.Title level={3} style={{ color: "#142A6C" }}>
                    {galleryTitle}
                </Typography.Title>
                <Select placeholder="Tìm kiếm địa phương..." showSearch style={{ width: isMobile ? "100%" : "240px" }} maxLength={20}>
                    {LOCATION_OPTIONS.filter(e => e.value != "all").map(e => {
                        return (
                            <Select.Option key={e.value} value={e.value}>
                                {e.label}
                            </Select.Option>
                        );
                    })}
                </Select>
            </div>
            <Row gutter={[16, 16]}>
                {galleyDatas?.map((galleyData, index) => {
                    return (
                        <Col key={index} {...colSpan} style={columnInRow === 5 ? { maxWidth: "20%" } : {}}>
                            <LinkHref type={MAP_WEB_DOMAIN.DESTINATION} href={galleyData?.slug} target="_self">
                                <ImageWithTextForward
                                    thumbnail={getS3URL(galleyData.banner || galleyData.avatar || galleyData.avatarUrl, isMobile ? "384x288" : "180x288")}
                                    title={galleyData.displayName}
                                    slug={galleyData.slug}
                                />
                            </LinkHref>
                        </Col>
                    );
                })}
            </Row>
        </div>
    );
};

export default DestinationGallery;
