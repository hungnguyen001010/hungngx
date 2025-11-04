"use client";
import { useAuth } from "@/providers/auth";
import { Modal } from "antd";
import { FC, useMemo, useState } from "react";

interface Props {
    srcMap: string;
    displayName: string;
}

const MapView: FC<Props> = ({ srcMap, displayName }) => {
    const { getStatic } = useAuth();
    const [open, setOpen] = useState(false);

    const supportedCities = ["cao bằng", "hà nội", "hải phòng", "đà nẵng"];
    const normalizedName = displayName?.trim().toLowerCase();
    const isSupported = supportedCities.includes(normalizedName);

    const iframeSrc = useMemo(() => {
        if (!isSupported) return "";
        return `https://vr360.yoolife.vn/map-34-province?project=34&city=${displayName}`;
    }, [displayName, isSupported]);

    return (
        <div className="w-full sm:w-[45%] flex flex-col sm:items-start sm:mt-6">
            <p className="font-bold text-[19px] mb-6 text-left">Tổng quan</p>

            <div className="w-full flex justify-center items-center mb-6 sm:justify-start">
                <button
                    type="button"
                    onClick={() => isSupported && setOpen(true)}
                    className={`relative block rounded-md overflow-hidden ${isSupported ? "cursor-pointer group" : "cursor-default"}`}
                >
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
                    {isSupported && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition duration-300">
                            <span className="text-white text-sm opacity-0 group-hover:opacity-100 transition">Xem bản đồ 360°</span>
                        </div>
                    )}
                </button>
            </div>
            {isSupported && (
                <Modal
                    open={open}
                    onCancel={() => setOpen(false)}
                    footer={null}
                    centered
                    width="80%"
                    styles={{
                        body: {
                            padding: 0,
                            height: "80vh",
                        },
                    }}
                    title={`Bản đồ 360° - ${displayName}`}
                >
                    <div className="relative w-full h-full overflow-hidden rounded-lg">
                        {iframeSrc && (
                            <iframe
                                src={iframeSrc}
                                title={`VR360 - ${displayName}`}
                                loading="lazy"
                                className="w-full h-full border-none"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        )}
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default MapView;
