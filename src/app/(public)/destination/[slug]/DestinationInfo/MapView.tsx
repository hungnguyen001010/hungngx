"use client";
import { useAuth } from "@/providers/auth";
import { FC } from "react";

interface Props {
    srcMap: string;
}
const MapView: FC<Props> = ({ srcMap }) => {
    const { getStatic } = useAuth();
    return (
        <div className="w-full flex-col sm:w-[40%] sm:items-start sm:mt-6">
            <p className="font-bold text-[19px] mb-6 text-left">Tổng quan</p>
            <div className="w-full flex justify-center items-center mb-6 sm:justify-start">
                <img src={getStatic(srcMap)} alt="" className="w-[226px] h-[321px] object-cover" />
            </div>
        </div>
    );
};
export default MapView;
