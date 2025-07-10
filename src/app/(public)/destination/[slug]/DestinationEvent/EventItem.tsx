import { IEvent } from "@/models/event";
import Image from "next/image";
import { FC } from "react";
import { FaUser } from "react-icons/fa6";

interface Props {
    data?: IEvent;
}
const EventItem: FC<Props> = ({ data }) => {
    return (
        <div className="flex flex-col shadow-lg h-[300px] rounded-[20px] p-4">
            <img
                src={"https://vphoto.vietnam.vn/thumb/1200x675/vietnam-stg/happy/2024/PHOTO/2025/04/106/2024_PHOTO_29549_33206_hoang-hon-chon-thon-que.jpeg"}
                alt=""
                width={400}
                height={400}
                className="rounded-lg"
            />
            <div>
                <div className="flex gap-2 py-2 items-center">
                    <img alt="" src="" className="w-[18px] h-[18px] rounded-full"></img>
                    <p className="font-normal m-0 text-gray-400">Nông nghiệp Việt Nam</p>
                </div>
                <p className="line-clamp-2 font-semibold">Đây là nội dung của tiêu đề bài viết ở đây tiêu đề có độ dài đến đây nhé</p>
                <p className="text-[#3B82F6] m-0">Sắp diễn ra • 08/01/2024</p>
                <p className="my-2 text-[#6B7280] text-[12px]">Thành phố Hồ Chí Minh</p>
                <div className="flex gap-2 items-center mt-4 text-[#6B7280]">
                    <FaUser />
                    <p className="m-0 text-[12px]">756 người quan tâm</p>
                </div>
            </div>
        </div>
    );
};
export default EventItem;
