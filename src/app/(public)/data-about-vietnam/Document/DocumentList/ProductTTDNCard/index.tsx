"use client";

import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./ProductTTDNCard.css";
import CollapsePanel, { ICollapsePanelProps } from "@/components/CollapsePanel";

const { Panel } = Collapse;

// Sample data
const documents = [
    {
        title: "Báo cáo HVPN 2023",
        description: "Kế hoạch 2024_gửi Hướng dẫn...",
        fileSize: "19.9KB",
        type: "doc",
    },
    {
        title: "Thể lệ cuộc thi HVPN",
        fileSize: "19.9KB",
        type: "doc",
    },
    {
        title: "Kế hoạch tổ chức HVPN",
        fileSize: "19.9KB",
        type: "pdf",
    },
];

const panels: ICollapsePanelProps = {
    panels: [
        {
            title: "AUDIO",
            documents: documents,
        },
        {
            title: "CUỘC THI ẢNH, VIDEO HAPPY VIETNAM",
            documents: documents,
        },
        {
            title: "CÁC GIẢI THƯỞNG THÔNG TIN ĐỐI NGOẠI",
            documents: documents,
        },
        {
            title: "TEXT",
            documents: documents,
        },
        {
            title: "VR",
            documents: documents,
        },
    ],
} as ICollapsePanelProps;

// Sản phẩm TTĐN
const ProductTTDNCard = () => {
    return (
        <Card title="SẢN PHẨM TTĐN" bordered={false} className="ttdn-card bg-[#D5F1E1] rounded-[8px]">
            <div className="ttdn-card-body p-1">
                <CollapsePanel panels={panels.panels} />
            </div>
        </Card>
    );
};

export default ProductTTDNCard;
