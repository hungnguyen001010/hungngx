"use client";

import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./DocCard.css";
import { ITreeData } from "@/models/treeData";
import CollapsePanel from "./CollapsePanel";

export default function DocCard({ data, bgPanel, bgTitle, bgBoder }: { data: ITreeData; bgPanel: string; bgTitle: string; bgBoder: string }) {
    return (
        <Card
            title={data?.category?.label}
            bordered={false}
            className={`rounded-[8px]`}
            style={{
                background: bgPanel,
                borderColor: bgBoder,
            }}
            styles={{
                body: {
                    background: bgPanel,
                    padding: "12px 12px 0px 12px",
                },
                header: {
                    padding: "12px",
                },
                title: {
                    background: bgTitle,
                    padding: "12px 16px",
                    border: "1px solid #0000000D",
                    borderRadius: "4px",
                },
            }}
        >
            <CollapsePanel data={data} />
        </Card>
    );
}
