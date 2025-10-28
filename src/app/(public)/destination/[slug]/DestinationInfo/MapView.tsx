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

    const isCaoBang = displayName?.trim().toLowerCase() === "cao bằng";

    const iframeSrc = useMemo(() => {
        if (!isCaoBang) return "";
        return `https://vr360.yoolife.vn/map-34-province?project=34&city=${displayName}`;
    }, [displayName, isCaoBang]);

    return (
        <div className="w-full sm:w-[45%] flex flex-col sm:items-start sm:mt-6">
            <p className="font-bold text-[19px] mb-6 text-left">Tổng quan</p>

            <div className="w-full flex justify-center items-center mb-6 sm:justify-start">
                <button
                    type="button"
                    onClick={() => isCaoBang && setOpen(true)}
                    className={`relative block ${isCaoBang ? "cursor-pointer" : "cursor-default"}`}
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
                </button>
            </div>
            {isCaoBang && (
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
