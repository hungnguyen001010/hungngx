'use client';

import { formatDate } from "@/utils/dayutils";
import { useEffect, useState } from "react";
type TimeTextProps = React.HTMLAttributes<HTMLDivElement> & {
    time: number;
};
function TimeText(props: TimeTextProps) {
    const [time, setTime] = useState<string>();
    useEffect(() => {
        setTime(formatDate(props.time));
    }, [props.time, formatDate]);
    return (
        <div {...props}>
            {time}
        </div>
    )
}

export default TimeText;