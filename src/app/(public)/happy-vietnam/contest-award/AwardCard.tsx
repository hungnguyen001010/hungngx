"use client";

import React from "react";
import { Card, Popover } from "antd";
import { useAuth } from "@/providers/auth";
import AwardTooltip from "./AwardTooltip";
import { getS3URL } from "@/utils/url-utils";

type Props = {
    submission?: any;
    labelText?: string;
    labelStyle?: any;
    size?: "small" | "medium" | "large";
    onOpen?: (s: any) => void;
    bodyPadding?: number;
    className?: string;
};

const sizeToHeight = { small: 180, medium: 200, large: 320 } as Record<string, number>;

export default function AwardCard({ submission, labelText, labelStyle, size = "small", onOpen, bodyPadding, className }: Props) {
    const { isMobile } = useAuth();
    if (!submission) return null;

    const height = sizeToHeight[size] || 180;
    const img = getS3URL(submission?.data?.resources?.[0]?.thumpId);

    const titleStyle: React.CSSProperties = {
        fontSize: size === "large" ? 18 : 14,
        fontWeight: 600,
        display: "block",
        wordBreak: "break-word",
        whiteSpace: isMobile ? "normal" : "nowrap",
        overflow: isMobile ? "visible" : "hidden",
        textOverflow: isMobile ? "unset" : "ellipsis",
    };

    const card = (
        <Card
            className={className || "award-card"}
            hoverable
            cover={<img src={img} alt={submission.title} style={{ height, objectFit: "cover", borderRadius: 8 }} />}
            onClick={() => onOpen && onOpen(submission)}
            style={{ borderRadius: 12 }}
            bodyStyle={typeof bodyPadding === "number" ? { padding: bodyPadding } : undefined}
        >
            <Card.Meta
                title={
                    <span title={submission.title} style={titleStyle}>
                        {submission.title}
                    </span>
                }
                description={<span style={{ fontSize: size === "large" ? 16 : 12, color: "#666" }}>{submission.author?.displayName}</span>}
            />
        </Card>
    );

    const label = labelText ? (
        <div style={{ position: "absolute", top: 12, left: 12, zIndex: 3 }}>
            <div
                style={{
                    padding: "6px 12px",
                    borderRadius: 10,
                    fontWeight: 700,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    ...labelStyle,
                }}
            >
                {labelText}
            </div>
        </div>
    ) : null;

    if (isMobile)
        return (
            <div style={{ position: "relative" }}>
                {label}
                {card}
            </div>
        );

    return (
        <div style={{ position: "relative" }}>
            {label}
            <Popover trigger={"hover"} content={<AwardTooltip data={submission} />}>
                {card}
            </Popover>
        </div>
    );
}
