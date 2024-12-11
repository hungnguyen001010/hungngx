import { getTimeStatus } from "@/utils/dayutils"

export default function TimeEvent(props: any) {

    const { type, msg } = getTimeStatus(props.tsStart, props.tsEnd);

    if (type === null || type === undefined) {
        return <div className="text-[#111827]">{"..."}</div>
    }

    if (type == 1) {
        return (<div className="text-[#6EE7B7]">{msg}</div>)
    }
    if (type == 2) {
        return (<div className="text-[#3B82F6]">{msg}</div>)
    }
    return (
        <div className="text-[#111827]">{msg}</div>
    )
}