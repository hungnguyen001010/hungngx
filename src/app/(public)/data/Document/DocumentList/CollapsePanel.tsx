"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Card, Collapse, List, Button } from "antd";
import { MinusOutlined, PlusOutlined, DownloadOutlined, FilePdfOutlined, FileWordOutlined } from "@ant-design/icons";
import { ITreeData } from "@/models/treeData";
import { formatFileSize, textIncludes } from "@/utils/common-utils";
import { IResource } from "@/models/resource";
import { getS3URL } from "@/utils/url-utils";
import { openDoc } from "@/action/docViewerSlice";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";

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

const CollapsePanel = ({ data: treeData }: { data: ITreeData }) => {
    const dispatch = useAppDispatch();
    const category = useSelector((state: RootState) => state.docViewer.category);
    const search = useSelector((state: RootState) => state.docViewer.search);

    const checkValue = useCallback(
        (objects: ITreeData): boolean => {
            const result = [];

            function traverse(list: ITreeData[]) {
                for (const obj of list) {
                    if (Array.isArray(obj.children)) {
                        traverse(obj.children); // Gọi đệ quy để duyệt các cấp con
                    }
                    if (category && obj.category.slug != category) {
                        continue;
                    }
                    if (textIncludes(obj.category?.label, search)) {
                        result.push(obj);
                    }
                    for (const f of obj.files) {
                        if (textIncludes(f.fileName, search)) {
                            result.push(obj);
                        }
                    }
                }
            }

            traverse([objects]);
            return result.length > 1;
        },
        [category, search],
    );

    const [activeKey, setActiveKey] = useState<string | string[]>([]);
    const [activeKeyChild, setActiveKeyChild] = useState<string | string[]>([]);
    const [activeKeyChild1, setActiveKeyChild1] = useState<string | string[]>([]);
    const [activeKeyChild2, setActiveKeyChild2] = useState<string | string[]>([]);

    const handleCollapseChange = (key: string | string[]) => {
        setActiveKey(key);
    };
    const handleCollapseChangeChild = (key: string | string[]) => {
        setActiveKeyChild(key);
    };
    const handleCollapseChangeChild1 = (key: string | string[]) => {
        setActiveKeyChild1(key);
    };
    const handleCollapseChangeChild2 = (key: string | string[]) => {
        setActiveKeyChild2(key);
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

    const data = useMemo(() => {
        function traverse(obj: ITreeData, isSubCate: boolean) {
            if (Array.isArray(obj.children)) {
                let hasChild = false;
                const childrenNew = [];
                const filesNew = [];
                for (let i = 0; i < obj.children.length; i++) {
                    const objChild = traverse(obj.children[i], isSubCate || obj.category.slug == category);
                    if (objChild) {
                        hasChild = true;
                        childrenNew.push(objChild);
                    }
                }

                if (category && !hasChild && !isSubCate && obj.category.slug != category) {
                    return null;
                }

                for (const f of obj.files) {
                    if (textIncludes(f.fileName, search)) {
                        hasChild = true;
                        filesNew.push(f);
                    }
                }

                if (!hasChild) {
                    return null;
                }

                const objNew: ITreeData = {
                    category: obj.category,
                    children: childrenNew,
                    files: filesNew,
                };

                return objNew;
            }
        }

        return traverse(treeData, treeData.category.slug == category);
    }, [treeData, category, search]);

    const panels = data?.children || [];

    return (
        <Collapse
            activeKey={activeKey}
            onChange={handleCollapseChange}
            expandIcon={({ isActive }) => (isActive ? <MinusOutlined style={{ color: "black" }} /> : <PlusOutlined style={{ color: "black" }} />)}
            expandIconPosition="right"
            ghost
        >
            {panels.map((panel, idx) => (
                <Panel
                    header={panel?.category?.label}
                    key={idx.toString()}
                    style={{ borderBottom: idx !== panels.length - 1 ? "solid 1px #ebebeb" : "", display: "block", padding: "4px 0px" }}
                >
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
                            {panel?.children?.map((panelChild, jdx) => (
                                <Panel
                                    header={panelChild?.category?.label}
                                    key={idx.toString() + "_" + jdx.toString()}
                                    style={{
                                        borderBottom: jdx !== panelChild?.children?.length - 1 ? "solid 1px #ebebeb" : "",
                                        display: "block",
                                        backgroundColor: "#FFFFFF",
                                    }}
                                >
                                    <Collapse
                                        activeKey={activeKeyChild1}
                                        onChange={handleCollapseChangeChild1}
                                        expandIcon={({ isActive }) =>
                                            isActive ? <MinusOutlined style={{ color: "black" }} /> : <PlusOutlined style={{ color: "black" }} />
                                        }
                                        expandIconPosition="right"
                                        ghost
                                    >
                                        {panelChild?.children?.map((panelChild1, kdx) => (
                                            <Panel
                                                header={panelChild1?.category?.label}
                                                key={idx.toString() + "_" + jdx.toString() + "_" + kdx.toString()}
                                                style={{
                                                    borderBottom: kdx !== panelChild1?.children?.length - 1 ? "solid 1px #ebebeb" : "",
                                                    display: "block",
                                                    backgroundColor: "#FFFFFF",
                                                }}
                                            >
                                                <Collapse
                                                    activeKey={activeKeyChild2}
                                                    onChange={handleCollapseChangeChild2}
                                                    expandIcon={({ isActive }) =>
                                                        isActive ? <MinusOutlined style={{ color: "black" }} /> : <PlusOutlined style={{ color: "black" }} />
                                                    }
                                                    expandIconPosition="right"
                                                    ghost
                                                >
                                                    {panelChild1?.children?.map((panelChild2, hdx) => (
                                                        <Panel
                                                            header={panelChild2?.category?.label}
                                                            key={idx.toString() + "_" + jdx.toString() + "_" + kdx.toString() + "_" + hdx.toString()}
                                                            style={{
                                                                borderBottom: kdx !== panelChild2?.children?.length - 1 ? "solid 1px #ebebeb" : "",
                                                                display: "block",
                                                                backgroundColor: "#FFFFFF",
                                                            }}
                                                        >
                                                            <List
                                                                itemLayout="horizontal"
                                                                dataSource={panelChild2?.files}
                                                                renderItem={item => (
                                                                    <List.Item
                                                                        className="cp-hover pl-2"
                                                                        actions={[
                                                                            <Button
                                                                                type="link"
                                                                                icon={
                                                                                    <DownloadOutlined
                                                                                        onClick={e => {
                                                                                            e.preventDefault();
                                                                                            handleDownLoadDocument(item);
                                                                                        }}
                                                                                    />
                                                                                }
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
                                                                        <div
                                                                            className="w-full"
                                                                            onClick={e => {
                                                                                e.preventDefault();
                                                                                handleViewDocument(item);
                                                                            }}
                                                                        >
                                                                            <List.Item.Meta
                                                                                style={{
                                                                                    alignItems: "center",
                                                                                }}
                                                                                avatar={getFileIconByType(item?.contentType)}
                                                                                title={item?.fileName}
                                                                                description={formatFileSize(item.size || 0)}
                                                                            />
                                                                        </div>
                                                                    </List.Item>
                                                                )}
                                                            />
                                                        </Panel>
                                                    ))}
                                                </Collapse>
                                                {(panelChild1?.children?.length == 0 || panelChild1?.files.length > 0) && (
                                                    <List
                                                        itemLayout="horizontal"
                                                        dataSource={panelChild1?.files}
                                                        renderItem={item => (
                                                            <List.Item
                                                                className="cp-hover pl-2"
                                                                actions={[
                                                                    <Button
                                                                        type="link"
                                                                        icon={
                                                                            <DownloadOutlined
                                                                                onClick={e => {
                                                                                    e.preventDefault();
                                                                                    handleDownLoadDocument(item);
                                                                                }}
                                                                            />
                                                                        }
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
                                                                <div
                                                                    className="w-full"
                                                                    onClick={e => {
                                                                        e.preventDefault();
                                                                        handleViewDocument(item);
                                                                    }}
                                                                >
                                                                    <List.Item.Meta
                                                                        style={{
                                                                            alignItems: "center",
                                                                        }}
                                                                        avatar={getFileIconByType(item?.contentType)}
                                                                        title={item?.fileName}
                                                                        description={formatFileSize(item.size || 0)}
                                                                    />
                                                                </div>
                                                            </List.Item>
                                                        )}
                                                    />
                                                )}
                                            </Panel>
                                        ))}
                                    </Collapse>
                                    {(panelChild?.children?.length == 0 || panelChild?.files.length > 0) && (
                                        <List
                                            itemLayout="horizontal"
                                            dataSource={panelChild?.files}
                                            renderItem={item => (
                                                <List.Item
                                                    className="cp-hover"
                                                    actions={[
                                                        <Button
                                                            type="link"
                                                            icon={
                                                                <DownloadOutlined
                                                                    onClick={e => {
                                                                        e.preventDefault();
                                                                        handleDownLoadDocument(item);
                                                                    }}
                                                                />
                                                            }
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
                                                    <div
                                                        className="w-full"
                                                        onClick={e => {
                                                            e.preventDefault();
                                                            handleViewDocument(item);
                                                        }}
                                                    >
                                                        <List.Item.Meta
                                                            style={{
                                                                alignItems: "center",
                                                            }}
                                                            avatar={getFileIconByType(item?.contentType)}
                                                            title={item?.fileName}
                                                            description={formatFileSize(item.size || 0)}
                                                        />
                                                    </div>
                                                </List.Item>
                                            )}
                                        />
                                    )}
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
                                    className="cp-hover pl-2"
                                    onClick={e => {
                                        e.preventDefault();
                                        handleViewDocument(item);
                                    }}
                                    actions={[
                                        <Button
                                            type="link"
                                            icon={
                                                <DownloadOutlined
                                                    onClick={e => {
                                                        e.preventDefault();
                                                        handleDownLoadDocument(item);
                                                    }}
                                                />
                                            }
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
                                        style={{
                                            alignItems: "center",
                                        }}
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
            {(panels?.length == 0 || data?.files?.length != 0) && (
                <ul className="ant-list">
                    <List
                        itemLayout="horizontal"
                        dataSource={data?.files}
                        renderItem={item => (
                            <List.Item
                                className="cp-hover pl-2"
                                actions={[
                                    <Button
                                        type="link"
                                        icon={
                                            <DownloadOutlined
                                                onClick={e => {
                                                    e.preventDefault();
                                                    handleDownLoadDocument(item);
                                                }}
                                            />
                                        }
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
                                    style={{
                                        alignItems: "center",
                                    }}
                                    avatar={getFileIconByType(item?.contentType)}
                                    title={item?.fileName}
                                    description={formatFileSize(item.size || 0)}
                                />
                            </List.Item>
                        )}
                    />
                </ul>
            )}
        </Collapse>
    );
};

export default CollapsePanel;
