"use client";

import { IAuthor } from "@/models/author";
import { Modal, Input, Spin } from "antd";
import { useState, useMemo } from "react";
import { getS3URL } from "@/utils/url-utils";
import { getLabelJob } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { TiInfoOutline } from "react-icons/ti";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { removeVietnameseTones } from "@/utils/common-utils";

interface Props {
    open: boolean;
    onClose: () => void;
}
const ListFigureAll = ({ open, onClose }: Props) => {
    const { useOpen, isMobile, t } = useAuth();
    const [filter, setFilter] = useState("");
    const figures = useSelector((state: RootState) => state.figure.figures);
    const status = useSelector((state: RootState) => state.figure.status);

    const filteredData = useMemo(() => {
        if (!filter) return figures;
        const filterText = removeVietnameseTones(filter.toLowerCase());
        return figures.filter(author => {
            const name = removeVietnameseTones(author.displayName?.toLowerCase() || "");
            return name.includes(filterText);
        });
    }, [filter, figures]);

    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            title={t("thaonk.notable_figure")}
            width={isMobile ? "100vw" : 800}
            style={{
                ...(isMobile
                    ? {
                          maxWidth: "100vw",
                          width: "100vw",
                          height: "100vh",
                          top: 0,
                          left: 0,
                          margin: 0,
                          padding: 0,
                          borderRadius: 0,
                      }
                    : { height: 600 }),
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
            }}
            styles={{
                body: {
                    height: isMobile ? "calc(100vh - 200px)" : 600,
                    overflowY: "auto",
                    padding: 0,
                },
            }}
        >
            <div style={{ height: "100%" }}>
                <div style={{ padding: 16 }}>
                    <Input placeholder={t("hpvn.search")} value={filter} onChange={e => setFilter(e.target.value)} allowClear autoFocus />
                </div>
                {status === "init" || status === "loading" ? <Spin /> : null}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-5 w-full h">
                    {filteredData.length === 0 ? (
                        <div className="col-span-2 md:col-span-5 flex flex-col items-center justify-center py-10">
                            <TiInfoOutline size={48} color="#9CA3AF" />
                            <div className="mt-4 text-gray-400 text-lg">{t("layout.menu.no_search_result")}</div>
                        </div>
                    ) : (
                        filteredData.map((celebrity, index) => (
                            <div
                                key={index}
                                className="flex py-2 md:p-4 flex-col flex-1 shrink basis-0 cp-hover"
                                onClick={() => {
                                    useOpen(MAP_WEB_DOMAIN.FIGURE, celebrity?.slug, "_self");
                                }}
                            >
                                <img
                                    src={getS3URL(celebrity?.avatarUrl, "128x128")}
                                    alt={`${celebrity?.displayName}`}
                                    className="object-cover self-center max-w-full aspect-square rounded-[68px] shadow-[0px_6px_23px_rgba(20,42,108,0.25)] w-[136px]"
                                />
                                <div className="mt-4 text-center font-inter-body-1-strong text-gray-600">{`${celebrity?.displayName}`}</div>
                                <p className="text-gray-400 text-center m-0">{getLabelJob(celebrity?.job)}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </Modal>
    );
};
export default ListFigureAll;
