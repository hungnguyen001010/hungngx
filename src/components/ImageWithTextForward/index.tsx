"use client";

import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useAuth } from "@/providers/auth";
import ArrowRightIcon from "@heroicons/react/24/solid/ArrowRightIcon";
import { Col, Row, Typography } from "antd";
import React from "react";

interface IImageWithTextForwardProps {
    thumbnail: string;
    title: string;
    slug?: string;
}

const ImageWithTextForward: React.FC<IImageWithTextForwardProps> = ({ thumbnail, title, slug }) => {
    const { useOpen } = useAuth();

    return (
        <div
            className="hover:shadow-lg bg-transparent h-72 relative rounded-md overflow-hidden"
            onClick={() => {
                useOpen(MAP_WEB_DOMAIN.DESTINATION, slug, "_self");
            }}
        >
            <img alt="thumbnail" src={thumbnail} className="w-full h-full object-cover opacity-80" />

            <div className="absolute bg-gradient-to-t from-black to-transparent flex-items-center justify-between bottom-0 w-full text-white p-5">
                <div className="font-merr-title">{title}</div>
                <ArrowRightIcon color="white" width={20} height={20} />
            </div>
        </div>
    );
};

export default ImageWithTextForward;
