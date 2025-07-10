import { IAuthor } from "@/models/author";
import EventCalendar from "./EventCalendar";
import EventSlider from "./EventSlider";
import { FC } from "react";
import EventEmpty from "./EventEmpty";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface Props {
    destination: IAuthor;
}
const DestinationEvent: FC<Props> = ({ destination }) => {
    return (
        <div>
            <p className="font-bold text-[23px]">Lịch sự kiện</p>
            <div className="flex flex-col gap-4 sm:flex-row">
                <EventCalendar destination={destination} />
                <EventSlider data={[]} />
            </div>
        </div>
    );
};
export default DestinationEvent;
