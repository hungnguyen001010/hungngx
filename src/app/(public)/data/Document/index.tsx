"use client";

import React from "react";
import { Layout, Input, Row, Col, Collapse, List, Card, Button, Typography } from "antd";
import DocumentList from "./DocumentList";
import DocumentHeader from "./DocumentHeader";
import { ExclamationCircleIcon } from "@heroicons/react/16/solid";

const { Content } = Layout;
const { Panel } = Collapse;

const data = [
    {
        title: "Báo cáo HVPN 2023",
        description: "Kế hoạch 2024_gửi Hướng dẫn...",
        fileSize: "19.9KB",
    },
    {
        title: "Kế hoạch tổ chức HVPN 2024",
        fileSize: "19.9KB",
    },
];

const DocumentPage = () => {
    return (
        <div className="w-full max-w-[1192px]">
            <div className="mb-2">
                <DocumentHeader listData={[]} />
            </div>
            <div className="flex flex-row justify-start ml-10 p-5 bg-[#FAFAFA] w-[95%]">
                <ExclamationCircleIcon className="w-6 h-6 text-gray-500 mr-2" />
                <Typography.Text>
                    Để tìm và tải văn bản, bạn có thể nhập từ khóa vào ô tìm kiếm. Sau đó, nhấp vào tên văn bản để xem trực tiếp hoặc chọn biểu tượng tải xuống
                    để lưu văn bản về thiết bị của bạn.
                </Typography.Text>
            </div>
            <DocumentList />
        </div>
    );
};

export default DocumentPage;
