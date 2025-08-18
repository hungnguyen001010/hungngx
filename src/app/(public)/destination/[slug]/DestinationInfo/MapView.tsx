"use client";
import { useAuth } from "@/providers/auth";
import { FC } from "react";

interface Props {
    srcMap: string;
}

const MapView: FC<Props> = ({ srcMap }) => {
    const { getStatic } = useAuth();

    return (
        <div className="w-full sm:w-[45%] flex flex-col sm:items-start sm:mt-6">
            <p className="font-bold text-[19px] mb-6 text-left">Tổng quan</p>

            <div className="w-full flex justify-center items-center mb-6 sm:justify-start">
                <img
                    src={getStatic(srcMap)}
                    alt="Bản đồ địa phương"
                    width={320}
                    className="object-contain"
                    style={{
                        maxWidth: "100%",
                        height: "auto",
                        display: "block",
                    }}
                />
            </div>
        </div>
    );
};

export default MapView;
