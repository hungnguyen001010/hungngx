"use client";

import { IAuthor } from "@/models/author";
import EventCalendar from "./EventCalendar";
import EventSlider from "./EventSlider";
import { FC } from "react";
import EventEmpty from "./EventEmpty";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Button } from "antd";
import { useRouter } from "next/navigation";
interface Props {
    destination: IAuthor;
}
const DestinationEvent: FC<Props> = ({ destination }) => {
    const router = useRouter();

    return (
        <div className="relative">
            <p className="font-merr-title text-blue-900 text-[23px] px-4">Lịch sự kiện</p>
            <div className="flex flex-col sm:flex-row m-4 gap-2 sm:gap-4">
                <EventCalendar destination={destination} />
                <EventSlider />
            </div>
            <div className="py-2 flex justify-center items-center cursor-pointer">
                <Button onClick={() => router.push("/events")}>Xem thêm</Button>
            </div>
        </div>
    );
};
export default DestinationEvent;
