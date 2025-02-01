"use client";

import { getDateSEO, getFullDate, getTimeStatus } from "@/utils/dayutils";
import { Tooltip } from "antd";

export default function TimeEvent(props: any) {
    const { type, msg } = getTimeStatus(props.tsStart, props.tsEnd);

    if (type === null || type === undefined) {
        return (
            <Tooltip
                title={`${getFullDate(props.tsStart)} -> ${getFullDate(props.tsEnd)}`}
                style={{
                    minWidth: "300px",
                }}
            >
                <time className="font-inter-body-2-trong text-[#111827]" dateTime={getDateSEO(props.tsStart)}>
                    {"..."}
                </time>
            </Tooltip>
        );
    }
    if (type == 1) {
        return (
            <Tooltip
                title={`${getFullDate(props.tsStart)} -> ${getFullDate(props.tsEnd)}`}
                style={{
                    minWidth: "300px",
                }}
            >
                <time className="font-inter-body-2-trong text-[#047857]" dateTime={getDateSEO(props.tsStart)}>
                    {msg}
                </time>
            </Tooltip>
        );
    }
    if (type == 2) {
        return (
            <Tooltip
                title={`${getFullDate(props.tsStart)} -> ${getFullDate(props.tsEnd)}`}
                style={{
                    minWidth: "300px",
                }}
            >
                <time className="font-inter-body-2-trong text-[#3B82F6]" dateTime={getDateSEO(props.tsStart)}>
                    {msg}
                </time>
            </Tooltip>
        );
    }
    return (
        <Tooltip
            title={`${getFullDate(props.tsStart)} -> ${getFullDate(props.tsEnd)}`}
            style={{
                minWidth: "300px",
            }}
        >
            <time className="font-inter-body-2-trong text-[#111827]" dateTime={getDateSEO(props.tsStart)}>
                {msg}
            </time>
        </Tooltip>
    );
}
