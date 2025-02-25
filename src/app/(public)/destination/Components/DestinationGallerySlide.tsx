"use client";

import { Col, Row, Typography } from "antd";
import React from "react";
import ImageWithTextForward from "@/components/ImageWithTextForward";
import LinkHref from "@/components/LinkHref";
import { IAuthor } from "@/models/author";

export interface IDestinationGalleryDataProps {
    title?: string;
    slug?: string;
    thumbnailUrl?: string;
    targetThumbnailUrl?: string;
}
export interface DestinationGallerySlideProps {
    destination: IAuthor;
    galleyDatas: IDestinationGalleryDataProps[];
    galleryTitle?: string;
    columnInRow?: number;
}

const DestinationGallerySlide: React.FC<DestinationGallerySlideProps> = ({ galleyDatas, galleryTitle, columnInRow, destination }) => {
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
            default:
                return { xs: 24, sm: 12, md: 8, lg: 8, xl: 8 }; // Default to 3 columns
        }
    };

    const colSpan = getColSpan();

    return (
        <div className="w-full bg-white container mx-auto py-8">
            <Typography.Title level={3} style={{ color: "#142A6C" }}>
                {galleryTitle}
            </Typography.Title>
            <Row gutter={[16, 16]}>
                {galleyDatas.map((galleyData, index) => {
                    return (
                        <Col key={index} {...colSpan} style={columnInRow === 5 ? { maxWidth: "20%" } : {}}>
                            <LinkHref href={galleyData.targetThumbnailUrl} target="_self">
                                <ImageWithTextForward
                                    thumbnail={galleyData.thumbnailUrl}
                                    title={galleyData.title}
                                    slug={`${destination.userName}/category/${galleyData.slug}`}
                                />
                            </LinkHref>
                        </Col>
                    );
                })}
            </Row>
        </div>
    );
};

export default DestinationGallerySlide;
