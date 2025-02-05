"use client";

import React, { useState } from "react";
import { Collapse, List, Button, Card } from "antd";
import "./DocCard.css";
import { ITreeData } from "@/models/treeData";
import CollapsePanel from "./CollapsePanel";

export default function DocCard({ data, bgPanel, bgTitle }: { data: ITreeData; bgPanel: string; bgTitle: string }) {
    console.log('data', data)
    return (
        <Card
            title={data?.category?.label}
            bordered={false}
            className={`rounded-[8px] ${bgTitle}`}
            styles={{
                body: {
                    background: bgPanel,
                },
            }}
        >
            <div className="p-1">
                <CollapsePanel data={data} />
            </div>
        </Card>
    );
}
