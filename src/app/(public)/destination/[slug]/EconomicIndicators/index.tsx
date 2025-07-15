"use client";

import { IAuthor } from "@/models/author";
import IndicatorItem from "./IndicatorItem";
import "./styles.css";
import { FC } from "react";

interface Props {
    destination: IAuthor;
}
const EconomicIndicators: FC<Props> = ({ destination }) => {
    return (
        <div className="flex flex-col sm:flex-row h-[580px] sm:h-[120px] justify-between bg-[#1e3a8a] text-white">
            <div className="flex-1 flex items-center justify-center relative">
                <IndicatorItem title={destination.info.gpddiaphuong} subTitle1="GDP" subTitle2="địa phương" />

                <div className="absolute bottom-0 sm:bottom-auto sm:right-0 sm:top-1/2 sm:translate-y-[-50%] w-[20%] h-px sm:w-px sm:h-[60%] bg-[#FFFFFF80]" />
            </div>

            <div className="flex-1 flex items-center justify-center relative">
                <IndicatorItem title={destination.info.tnbq} subTitle1="Thu nhập" subTitle2="bình quân" />

                <div className="absolute bottom-0 sm:bottom-auto sm:right-0 sm:top-1/2 sm:translate-y-[-50%] w-[20%] h-px sm:w-px sm:h-[60%] bg-[#FFFFFF80]" />
            </div>

            <div className="flex-1 flex items-center justify-center">
                <IndicatorItem title={destination.info.cstd} subTitle1="Chỉ số" subTitle2="tiêu dùng" />
            </div>
        </div>
    );
};

export default EconomicIndicators;
