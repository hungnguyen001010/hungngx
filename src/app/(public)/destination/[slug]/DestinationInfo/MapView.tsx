"use client";
import { useAuth } from "@/providers/auth";

const MapView = () => {
    const { getStatic } = useAuth();
    return (
        <div className="w-full flex-col sm:w-[40%] sm:items-start sm:mt-6">
            <p className="font-bold text-[19px] mb-6 text-left">Tổng quan</p>
            <div className="w-full flex justify-center items-center mb-6 sm:justify-start">
                <img src={getStatic("/images/destination/tuyen-quang.png")} alt="" className="w-[226px] h-[321px] object-cover" />
            </div>
        </div>
    );
};
export default MapView;
