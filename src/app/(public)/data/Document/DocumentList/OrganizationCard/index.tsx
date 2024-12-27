import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./OrganizationCard.css";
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
            title: "BỘ NGÀNH",
            documents: documents,
        },
        {
            title: "CƠ QUAN BÁO CHÍ",
            documents: documents,
        },
        {
            title: "ĐỊA PHƯƠNG",
            documents: documents,
        },
    ],
} as ICollapsePanelProps;

// Tổ chức thực hiện, hoạt động TTĐN
const OrganizationCard = () => {
    return (
        <Card title="TỔ CHỨC THỰC HIỆN, HOẠT ĐỘNG TTĐN" bordered={false} className="organization-card bg-[#d1dff0] rounded-[8px]">
            <div className="organization-card-body p-1">
                <CollapsePanel panels={panels.panels} />
            </div>
        </Card>
    );
};

export default OrganizationCard;
