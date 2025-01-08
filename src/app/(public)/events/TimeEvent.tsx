"use client";

import { getTimeStatus } from "@/utils/dayutils";

export default function TimeEvent(props: any) {
    const { type, msg } = getTimeStatus(props.tsStart, props.tsEnd);

    if (type === null || type === undefined) {
        return <div className="font-inter-body-2-trong text-[#111827]">{"..."}</div>;
    }
    if (type == 0 || type == 1) {
        return <div className="font-inter-body-2-trong text-[#047857]">{msg}</div>;
    }
    if (type == 2) {
        return <div className="font-inter-body-2-trong text-[#3B82F6]">{msg}</div>;
    }
    return <div className="font-inter-body-2-trong text-[#111827]">{msg}</div>;
}
