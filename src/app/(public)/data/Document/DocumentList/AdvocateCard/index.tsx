"use client";

import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./AdvocateCard.css";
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
            title: "1. BÁO CÁO CHÍNH TRỊ ĐẠI HỘI",
            documents: documents,
        },
        {
            title: "2. NGHỊ QUYẾT",
            documents: documents,
        },
        {
            title: "3. KẾT LUẬN",
            documents: documents,
        },
        {
            title: "4. CHỈ THỊ",
            documents: documents,
        },
        {
            title: "5. HƯỚNG DẪN",
            documents: documents,
        },
        {
            title: "6. BÀI PHÁT BIỂU, BÀI VIẾT",
            documents: documents,
        },
        {
            title: "7. TÀI LIỆU NGHIÊN CỨU, HỌC TẬP",
            documents: documents,
        },
    ],
} as ICollapsePanelProps;

// Chủ trương, đường lối
const AdvocateCard = () => {
    return (
        <Card title="CHỦ TRƯƠNG, ĐƯỜNG LỐI" bordered={false} className="advocate-card bg-[#d1dff0] rounded-[8px]">
            <div className="advocate-card-body p-1">
                <CollapsePanel panels={panels.panels} />
            </div>
        </Card>
    );
};

export default AdvocateCard;
