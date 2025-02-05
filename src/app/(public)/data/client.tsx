"use client";

import React from "react";
import { Layout, Input, Row, Col, Collapse, List, Card, Button, Typography } from "antd";
import { ExclamationCircleIcon } from "@heroicons/react/16/solid";
import DocumentHeader from "./Document/DocumentHeader";
import DocumentList from "./Document/DocumentList";
import DocCard from "./Document/DocumentList/DocCard";
import { ITreeData } from "@/models/treeData";
import ModelViewer from "./ModelViewer";

const ClientCommopment = ({ listData }: { listData: ITreeData[] }) => {
    const listColorTitle = ["#D5F1E1", "#d1dff0", "#dacff0", "#D5F1E1", "#fff3d1", "#EEEEEE", "#d1dff0"];
    const listColorBody = ["#f7fffb", "#f6faff", "#f9f6fe", "#f7fffb", "#fffaec", "#ffffff", "#f6faff"];
    const listColorBoder = ["#D5F1E1", "#D1DFF0", "#D1DFF0", "#D5F1E1", "#FFF3D1", "#E2E2E2", "#f6faff"];

    return (
        <div className="w-full flex-center">
            <div className="w-full max-w-[1192px] flex-center">
                <div className="w-full px-4">
                    <div className="mb-2 mt-8">
                        <DocumentHeader listData={listData} />
                    </div>
                    <div
                        className="flex flex-row justify-start p-5 bg-[#FAFAFA] my-4"
                        style={{
                            border: "1px solid #EBEBEB",
                            borderRadius: "8px",
                        }}
                    >
                        <ExclamationCircleIcon className="w-6 h-6 text-gray-500 mr-2" />
                        <Typography.Text className="finter-body-1-new text-[#4B4C4E]">
                            Để tìm và tải văn bản, bạn có thể nhập từ khóa vào ô tìm kiếm. Sau đó, nhấp vào tên văn bản để xem trực tiếp hoặc chọn biểu tượng
                            tải xuống để lưu văn bản về thiết bị của bạn.
                        </Typography.Text>
                    </div>
                    <Row gutter={[16, 16]}>
                        {/* Sản phẩm TTĐN */}
                        {listData?.map((e, idx) => (
                            <Col key={idx} xs={24} sm={12} md={12}>
                                <DocCard
                                    data={e}
                                    bgBoder={listColorBoder[idx % listColorBody.length]}
                                    bgPanel={listColorBody[idx % listColorBody.length]}
                                    bgTitle={listColorTitle[idx % listColorTitle.length]}
                                ></DocCard>
                            </Col>
                        ))}
                    </Row>
                </div>
                <ModelViewer />
            </div>
        </div>
    );
};
export default ClientCommopment;
