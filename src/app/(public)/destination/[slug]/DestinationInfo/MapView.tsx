"use client";
import { useAuth } from "@/providers/auth";
import { Modal } from "antd";
import { FC, useMemo, useState } from "react";

interface Props {
    srcMap: string;
    displayName: string;
}

const MapView: FC<Props> = ({ srcMap, displayName }) => {
    const { getStatic, t } = useAuth();
    const [open, setOpen] = useState(false);

    const iframeSrc = useMemo(() => {
        return `https://vr360.yoolife.vn/map-34-province?project=34&city=${displayName}`;
    }, [displayName]);

    return (
        <div className="w-full sm:w-[45%] flex flex-col sm:items-start sm:mt-6">
            <p className="font-bold text-[19px] mb-6 text-left">{t("tund.destination.overview")}</p>

            <div className="w-full flex flex-col justify-center items-center mb-6 sm:justify-start gap-3">
                {/* Ảnh bản đồ */}
                <button type="button" onClick={() => setOpen(true)} className="relative block rounded-md overflow-hidden cursor-pointer group">
                    <img
                        src={getStatic(srcMap)}
                        alt="Bản đồ địa phương"
                        width={320}
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{
                            maxWidth: "100%",
                            height: "auto",
                            display: "block",
                        }}
                    />

                    {/* Overlay hover */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition duration-300">
                        <span className="text-white text-sm opacity-0 group-hover:opacity-100 transition">{t("tund.destination.map360")}</span>
                    </div>
                </button>

                <button
                    onClick={() => setOpen(true)}
                    className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-[#1e3a8a] hover:scale-105 rounded-full"
                >
                    {t("tund.destination.explore360")}
                </button>
            </div>

            {/* Modal hiển thị bản đồ 360° */}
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
        </div>
    );
};

export default MapView;
