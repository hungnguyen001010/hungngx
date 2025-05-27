import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./PolicyCard.css";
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
            title: "1. VĂN BẢN TTĐN",
            documents: documents,
        },
        {
            title: "2. VĂN BẢN LIÊN QUAN",
            documents: documents,
        },
        {
            title: "3. PHÁP LUẬT QUỐC TẾ",
            documents: documents,
        },
    ],
} as ICollapsePanelProps;

// Chính sách, Pháp luật
const PolicyCard = () => {
    return (
        <Card title="CHÍNH SÁCH, PHÁP LUẬT" bordered={false} className="policy-card bg-[#dacff0] rounded-[8px]">
            <div className="policy-card-body p-1">
                <CollapsePanel panels={panels.panels} />
            </div>
        </Card>
    );
};

export default PolicyCard;
