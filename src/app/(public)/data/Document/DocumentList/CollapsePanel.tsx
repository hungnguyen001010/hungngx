"use client";

import React, { useState } from "react";
import { Card, Collapse, List, Button } from "antd";
import { MinusOutlined, PlusOutlined, DownloadOutlined, FilePdfOutlined, FileWordOutlined } from "@ant-design/icons";
import { ITreeData } from "@/models/treeData";
import { formatFileSize } from "@/utils/common-utils";
import { IResource } from "@/models/resource";
import { getS3URL } from "@/utils/url-utils";
import { openDoc } from "@/action/docViewerSlice";
import { useAppDispatch } from "@/store/store";

const { Panel } = Collapse;

export interface ICollapsePanelProps {
    panels: ICollapseData[];
}

interface ICollapseData {
    title: string;
    documents: IDocument[];
}

interface IDocument {
    title: string;
    description: string;
    fileSize: string;
    type: string;
}

const CollapsePanel = ({ data }: { data: ITreeData }) => {
    const dispatch = useAppDispatch();

    const panels = data.children || [];
    const [activeKey, setActiveKey] = useState<string | string[]>([]);
    const [activeKeyChild, setActiveKeyChild] = useState<string | string[]>([]);

    const handleCollapseChange = (key: string | string[]) => {
        setActiveKey(key);
    };
    const handleCollapseChangeChild = (key: string | string[]) => {
        setActiveKeyChild(key);
    };

    const handleDownLoadDocument = (item: IResource) => {
        const a = document.createElement("a");
        a.href = getS3URL(item.signedUrl);
        a.target = "_blank";
        a.download = item.fileName;
        a.click();
    };

    const handleViewDocument = (item: IResource) => {
        dispatch(
            openDoc({
                type: item.contentType,
                name: item.fileName,
                url: getS3URL(item.signedUrl),
            }),
        );
    };

    const getFileIcon = (type: string) => {
        switch (type) {
            case "pdf":
                return <FilePdfOutlined style={{ color: "red", fontSize: "24px" }} />;
            case "doc":
                return <FileWordOutlined style={{ color: "blue", fontSize: "24px" }} />;
            default:
                return null;
        }
    };
    const isSupported = () => {
        try {
            return (
                (typeof navigator !== "undefined" && navigator.mimeTypes && navigator.mimeTypes["application/pdf"] !== undefined) ||
                (typeof window !== "undefined" && typeof window["PDFViewerElement"] === "function")
            );
        } catch (ex) {
            //no-error
        }
        return false;
    };

    const getFileIconByType = (type: string) => {
        if (type.includes("doc") || type.includes("word")) {
            return <FileWordOutlined style={{ color: "blue", fontSize: "24px" }} />;
        }
        switch (type) {
            case "application/pdf":
                return <FilePdfOutlined style={{ color: "red", fontSize: "24px" }} />;
            case "application/msword":
                return <FileWordOutlined style={{ color: "blue", fontSize: "24px" }} />;
            default:
                return null;
        }
    };
    return (
        <Collapse
            activeKey={activeKey}
            onChange={handleCollapseChange}
            expandIcon={({ isActive }) => (isActive ? <MinusOutlined style={{ color: "black" }} /> : <PlusOutlined style={{ color: "black" }} />)}
            expandIconPosition="right"
            ghost
        >
            {panels.map((panel, index) => (
                <Panel header={panel?.category?.label} key={index.toString()} style={{ borderBottom: index !== panels.length - 1 ? "solid 1px #ebebeb" : "" }}>
                    {panel?.children?.length != 0 && (
                        <Collapse
                            activeKey={activeKeyChild}
                            onChange={handleCollapseChangeChild}
                            expandIcon={({ isActive }) =>
                                isActive ? <MinusOutlined style={{ color: "black" }} /> : <PlusOutlined style={{ color: "black" }} />
                            }
                            expandIconPosition="right"
                            ghost
                        >
                            {panel?.children?.map((panelChild, index) => (
                                <Panel
                                    header={panelChild?.category?.label}
                                    key={index.toString()}
                                    style={{
                                        borderBottom: index !== panelChild?.children?.length - 1 ? "solid 1px #ebebeb" : "",
                                        backgroundColor: "#FFFFFF",
                                    }}
                                >
                                    <List
                                        itemLayout="horizontal"
                                        dataSource={panelChild?.files}
                                        renderItem={item => (
                                            <List.Item
                                                className="cp-hover"
                                                onClick={e => {
                                                    e.preventDefault();
                                                    handleViewDocument(item);
                                                }}
                                                actions={[
                                                    <Button
                                                        type="link"
                                                        icon={<DownloadOutlined onClick={() => handleDownLoadDocument(item)} />}
                                                        href="#"
                                                        key="download"
                                                    />,
                                                ]}
                                                style={{
                                                    backgroundColor: "#FFFFFF",
                                                    borderRadius: "8px",
                                                    marginBottom: "8px",
                                                    //	border: '1px solid #d9d9d9'
                                                }}
                                            >
                                                <List.Item.Meta
                                                    avatar={getFileIconByType(item?.contentType)}
                                                    title={item?.fileName}
                                                    description={formatFileSize(item.size || 0)}
                                                />
                                            </List.Item>
                                        )}
                                    />
                                </Panel>
                            ))}
                        </Collapse>
                    )}
                    {(panel?.children?.length == 0 || panel?.files?.length != 0) && (
                        <List
                            itemLayout="horizontal"
                            dataSource={panel?.files}
                            renderItem={item => (
                                <List.Item
                                    className="cp-hover"
                                    onClick={e => {
                                        e.preventDefault();
                                        handleViewDocument(item);
                                    }}
                                    actions={[<Button type="link" icon={<DownloadOutlined onClick={() => handleDownLoadDocument(item)} />} key="download" />]}
                                    style={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        marginBottom: "8px",
                                        //	border: '1px solid #d9d9d9'
                                    }}
                                >
                                    <List.Item.Meta
                                        avatar={getFileIconByType(item?.contentType)}
                                        title={item?.fileName}
                                        description={formatFileSize(item.size || 0)}
                                    />
                                </List.Item>
                            )}
                        />
                    )}
                </Panel>
            ))}
            {/* {(panels?.length == 0 || data?.files?.length != 0) && (
                <List
                    itemLayout="horizontal"
                    dataSource={data?.files}
                    renderItem={item => (
                        <List.Item
                            actions={[<Button type="link" icon={<DownloadOutlined onClick={() => handleDownLoadDocument(item)} />} key="download" />]}
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                marginBottom: "8px",
                                //	border: '1px solid #d9d9d9'
                            }}
                        >
                            <List.Item.Meta avatar={getFileIconByType(item?.contentType)} title={item?.fileName} description={formatFileSize(item.size || 0)} />
                        </List.Item>
                    )}
                />
            )} */}
        </Collapse>
    );
};

export default CollapsePanel;
