"use client";

import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./ExpertiseCard.css";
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
            title: "HƯỚNG DẪN NGHIỆP VỤ",
            documents: documents,
        },
        {
            title: "TRI THỨC NGHIỆP VỤ",
            documents: documents,
        },
    ],
} as ICollapsePanelProps;

// Nghiệp vụ
const ExpertiseCard = () => {
    return (
        <Card title="Nghiệp vụ" bordered={false} className="expertise-card bg-[#fff3d1] rounded-[8px]">
            <div className="expertise-card-body p-1">
                <CollapsePanel panels={panels.panels} />
            </div>
        </Card>
    );
};

export default ExpertiseCard;
