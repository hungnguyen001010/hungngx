import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./ProgramCard.css";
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
            title: "BÁO CHÍ - PHÁT THANH - TRUYỀN HÌNH - THÔNG TIN ĐỐI NGOẠI",
            documents: documents,
        },
        {
            title: "BIÊN GIỚI ĐẤT LIỀN",
            documents: documents,
        },
        {
            title: "CÁC CHƯƠNG TRÌNH MTTG",
            documents: documents,
        },
        {
            title: "CÁC ĐỀ ÁN, DỰ ÁN, KẾ HOẠCH TRUYỀN THÔNG ĐỐI NGOẠI KHÁC",
            documents: documents,
        },
        {
            title: "NGOẠI GIAO, ĐỐI NGOẠI",
            documents: documents,
        },
        {
            title: "TRUYỀN THÔNG QUYỀN CON NGƯỜI",
            documents: documents,
        },
        {
            title: "TUYÊN TRUYỀN BIỂN, ĐẢO",
            documents: documents,
        },
    ],
} as ICollapsePanelProps;

// Chương trình, đề án, dự án, quy hoạch, kế hoạch
const ProgramCard = () => {
    return (
        <Card title="CHƯƠNG TRÌNH, ĐỀ ÁN, DỰ ÁN, QUY HOẠCH, KẾ HOẠCH" bordered={false} className="program-card bg-[#D5F1E1] rounded-[8px]">
            <div className="program-card-body p-1">
                <CollapsePanel panels={panels.panels} />
            </div>
        </Card>
    );
};

export default ProgramCard;
