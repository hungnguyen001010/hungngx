"use client";

import React from "react";
import { Layout, Input, Button, Select, Row, Col, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useAuth } from "@/providers/auth";
import { ITreeData } from "@/models/treeData";
import { textIncludes } from "@/utils/common-utils";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { changeSearch } from "@/action/docViewerSlice";

const { Header } = Layout;
const { Title } = Typography;

const DocumentHeader = ({ listData }: { listData: ITreeData[] }) => {
    const { isMobile } = useAuth();
    const dispatch = useAppDispatch();
    const category = useSelector((state: RootState) => state.docViewer.category);
    const search = useSelector((state: RootState) => state.docViewer.search);

    const flattenList = (objects: ITreeData[]): ITreeData[] => {
        const result = [];

        function traverse(list) {
            for (const obj of list) {
                result.push(obj);
                if (Array.isArray(obj.children)) {
                    traverse(obj.children); // Gọi đệ quy để duyệt các cấp con
                }
            }
        }

        traverse(objects);
        return result;
    };
    const listOption = [
        {
            value: "",
            label: "Tất cả",
        },
        ...(flattenList(listData)?.map(e => {
            return {
                value: e.category?.slug,
                label: e.category?.label,
            };
        }) || []),
    ];

    return (
        <Row justify="space-between" className={`${isMobile ? "gap-4" : ""}`}>
            <Col xs={24} sm={12} md={8} lg={6} className="px-0">
                <Title level={3} style={{ color: "#142A6C", margin: 0 }} className="font-merr-h1">
                    Tài liệu
                </Title>
            </Col>
            <Col xs={24} sm={12} md={16} lg={18} className="px-0">
                <Row justify="end" align="middle" gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={8} lg={8}>
                        <Input
                            prefix={<SearchOutlined />}
                            placeholder="Tìm kiếm nội dung..."
                            className="w-full"
                            value={search}
                            onChange={e => {
                                dispatch(
                                    changeSearch({
                                        search: e.target.value,
                                        category: category,
                                    }),
                                );
                            }}
                        />
                    </Col>
                    <Col xs={16} sm={8} md={4} lg={4}>
                        <Select
                            value={category}
                            className="w-full"
                            showSearch
                            filterOption={(input, option) => textIncludes(option?.label, input) || textIncludes(option?.value, input)}
                            options={listOption}
                            onChange={e => {
                                dispatch(
                                    changeSearch({
                                        search: search,
                                        category: e,
                                    }),
                                );
                            }}
                        >
                            <Select.Option value="">Tất cả</Select.Option>
                        </Select>
                    </Col>
                    <Col
                        xs={8}
                        sm={4}
                        md={4}
                        lg={4}
                        style={
                            isMobile
                                ? {}
                                : {
                                      flex: 0,
                                  }
                        }
                    >
                        <Button
                            icon={<ArrowPathIcon className="w-4 h-4 text-gray-500" />}
                            size="middle"
                            type="default"
                            onClick={() => {
                                dispatch(
                                    changeSearch({
                                        search: "",
                                        category: "",
                                    }),
                                );
                            }}
                        >
                            Đặt lại
                        </Button>
                    </Col>
                </Row>
            </Col>
        </Row>
    );
};

export default DocumentHeader;
