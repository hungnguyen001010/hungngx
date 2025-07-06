"use client";
import { IDestinationInfoItem } from "@/models/destination";
import { FC, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import InfoDetailModal from "./InfoDetailModal";

interface Props {
    data: IDestinationInfoItem;
}
const InfoItem: FC<Props> = ({ data }) => {
    const [openDetail, setOpenDetail] = useState(false);

    return (
        <>
            <div className={`flex flex-col gap-5 font-sans text-[15px] mb-5 border-b border-gray-200 sm:border-none sm:mb-0`}>
                {data.icon}
                <p className="font-bold m-0">{data.label}</p>

                {data.hasDetail ? (
                    <div className="flex gap-2 cursor-pointer mb-3 items-center" onClick={() => setOpenDetail(true)}>
                        <p className="m-0">Xem chi tiết</p>
                        <IoIosArrowForward size={20} />
                    </div>
                ) : (
                    <p className="">{data.value}</p>
                )}
            </div>
            {openDetail ? <InfoDetailModal open={openDetail} onClose={() => setOpenDetail(false)} data={data} /> : null}
        </>
    );
};
export default InfoItem;
