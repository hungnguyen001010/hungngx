"use client";

import React, { useEffect, useState } from "react";
import { ICategory } from "@/models/category";
import { IGroupCategory } from "@/models/destination";
import DestinationGallerySlide from "../Components/DestinationGallerySlide";
import EmptyData from "@/components/EmptyData";
import { SectionCard3 } from "../../_components/client/SectionCard3";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { fetchEventsByAuthorAsync, fetchEventsByDestinationAsync, fetchMoreEventsByDestinationAsync } from "@/action/eventAuthorSlice";
import { Button, Modal } from "antd";
import { IEvent } from "@/models/event";
import { IStatus } from "@/models/types";
import LoadingData from "@/components/LoadingData";
import VitriIcon from "./icon/VitriIcon";
import NgayThanhLapIcon from "./icon/NgayThanhLapIcon";
import DonViHanhChinhIcon from "./icon/DonViHanhChinhIcon";
import DienTichIcon from "./icon/DienTichIcon";
import DanSoIcon from "./icon/DanSoIcon";
import MatDoDanSoIcon from "./icon/MatDoDanSoIcon";
import KhiHauIcon from "./icon/KhiHauIcon";
import DacDiemTuNhienIcon from "./icon/DacDiemTuNhienIcon";
import LichSuHinhThanhIcon from "./icon/LichSuHinhThanhIcon";
import { ChevronRightIcon } from "@heroicons/react/16/solid";
import { IAuthor } from "@/models/author";
import { getS3URL } from "@/utils/url-utils";
import { BannerHappyNgheAn } from "@/layouts/original/components/BannerHappy";

const ShowDetailEvent = ({ events, status }: { events: IEvent[]; status: IStatus }) => {
    if (status == "init" || status == "loading") {
        return <LoadingData />;
    }

    if (!events || events.length == 0) {
        return <EmptyData text="Hiện tại không có sự kiện nào để hiển thị" />;
    }
    return (
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-4`}>
            {events.map((event, idx) => {
                return <SectionCard3 key={idx} event={event} />;
            })}
        </div>
    );
};

interface SectionInfo {
    icon: React.ReactNode;
    label: string;
    value: string;
    hasDetail?: boolean;
}
export const SectionInfo = ({ info }: { info: SectionInfo }) => {
    const { t, isMobile } = useAuth();
    const [open, setOpen] = useState<boolean>(false);
    const handleClose = () => {
        setOpen(false);
    };

    return (
        <div className={`flex flex-col w-full min-h-[125px] max-w-[320px] ${isMobile ? "flex-center" : ""}`}>
            <div className="object-contain w-12 aspect-square">{info.icon}</div>
            <div className="mt-2 text-base leading-relaxed text-gray-500">{info.label}</div>
            <div
                className={`flex gap-2 items-center mt-2 w-full text-xl font-semibold text-gray-700 cursor-pointer  ${isMobile ? "flex-center" : ""}`}
                onClick={() => setOpen(true)}
            >
                <div className="self-stretch my-auto">{info.hasDetail ? "Xem chi tiết" : info.value}</div>
                {info.hasDetail && <ChevronRightIcon className="object-contain shrink-0 self-stretch my-auto w-4 aspect-square" />}
            </div>
            {info.hasDetail && (
                <Modal
                    title={
                        <div className="text-grap-900">
                            <div className="object-contain font-merr-title w-12 aspect-square">{info.icon}</div>
                            <div className="mt-2 font-merr-title leading-relaxed text-gray-900">{info.label}</div>
                        </div>
                    }
                    open={open}
                    onClose={handleClose}
                    onCancel={handleClose}
                    footer={null}
                >
                    <div className="w-full min-h-[400px]">{info.value}</div>
                </Modal>
            )}
        </div>
    );
};

export const StatisticInfo = ({ info }) => {
    const { t, isMobile } = useAuth();
    const [open, setOpen] = useState<boolean>(false);
    const handleClose = () => {
        setOpen(false);
    };

    return (
        <div className={`flex flex-col w-full min-h-[120px] max-w-[320px] ${isMobile ? "flex-center" : ""}`}>
            <div className="text-blue-900 finter-700-title">{info.value}</div>
            <div className="mt-1 finter-h1 text-gray-500">{info.description}</div>
        </div>
    );
};

const ClientCommopment = ({ destination, category, listGroupCategory }: { destination: IAuthor; category: ICategory; listGroupCategory: IGroupCategory[] }) => {
    const dispatch = useAppDispatch();
    const { relations, status: statusRelationAuthor } = useSelector((state: RootState) => state.relation);
    const { events, status: statusEventAuthor, page, statusMore, more } = useSelector((state: RootState) => state.eventAuthor);
    const { total: totalPost } = useSelector((state: RootState) => state.postAuthor);
    const { t, isMobile } = useAuth();

    useEffect(() => {
        dispatch(fetchEventsByDestinationAsync({ location: destination?.slug, page: 0, pageSize: 6 }));
    }, [dispatch, destination]);

    const handleFetchMoreItem = () => {
        dispatch(fetchMoreEventsByDestinationAsync({ location: destination?.slug, page: page, pageSize: 6 }));
    };

    const customOrder = ["destination-tin-tuc", "thoi-su-dia-phuong", "kinh-te-dia-phuong", "van-hoa-dia-phuong", "du-lich-dia-phuong", "san-pham-dia-phuong"];
    const orderMap = new Map(customOrder.map((slug, index) => [slug, index]));

    const sectionData: SectionInfo[] = [
        {
            icon: <VitriIcon />,
            label: "Vị trí",
            value: destination?.info?.vitri,
        },
        {
            icon: <DienTichIcon />,
            label: "Diện tích",
            value: destination?.info?.dientich + " km²",
        },
        {
            icon: <KhiHauIcon />,
            label: "Khí hậu",
            value: destination?.info?.khihau,
        },
        {
            icon: <NgayThanhLapIcon />,
            label: "Ngày thành lập",
            value: destination?.info?.ngaythanhlap,
        },
        {
            icon: <DanSoIcon />,
            label: "Dân số",
            value: destination?.info?.danso + " " + "người",
        },
        {
            icon: <DacDiemTuNhienIcon />,
            label: "Đặc điểm tự nhiên",
            value: destination?.info?.dacdiemtunhien,
            hasDetail: true,
        },
        {
            icon: <DonViHanhChinhIcon />,
            label: "Đơn vị hành chính",
            value: destination?.info?.donvihanhchinh,
        },

        {
            icon: <MatDoDanSoIcon />,
            label: "Mật độ dân số",
            value: destination?.info?.matdodanso + " " + "người/km²",
        },

        {
            icon: <LichSuHinhThanhIcon />,
            label: "Lịch sử hình thành & phát triển",
            value: destination?.info?.lichsuhinhthanh,
            hasDetail: true,
        },
    ];

    const statisticsData = {
        items: [
            {
                value: destination?.info?.parindex,
                description: "Chỉ số cc hành chính - PAR Index",
            },
            {
                value: destination?.info?.pci,
                description: "Chỉ số năng lực cạnh tranh cấp tỉnh - PCI",
            },
            {
                value: destination?.info?.papi,
                description: "Chỉ số hiệu quả quản trị và hc công - PAPI",
            },
            {
                value: destination?.info?.pii,
                description: "Chỉ số đổi mới sáng tạo - PII",
            },
            {
                value: destination?.info?.dti,
                description: "BCS đánh giá, xếp hạng mức độ CĐS (DTI)",
            },
        ],
    };

    return (
        <div className="flex-col w-full flex-center">
            {(destination?.slug == "nghe-an" ) && (
                <BannerHappyNgheAn />
            )}
            <div className={`relative w-full max-w-[1192px] px-11 ${isMobile ? "pt-6" : "pt-20"} pb-20`}>
                <div className="absolute inset-0 bg-[url('/assets/images/destination-info.png')] bg-cover bg-center opacity-10" style={{ zIndex: -1 }}></div>
                
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 mt-4`}>
                    {sectionData.map((info, idx) => {
                        return <SectionInfo key={idx} info={info} />;
                    })}
                </div>
            </div>
            
            <div className="w-full max-w-[1192px] px-4">
                {listGroupCategory?.map((groupCategory, idx) => (
                    <DestinationGallerySlide
                        key={idx}
                        destination={destination}
                        galleyDatas={groupCategory?.children
                            ?.map(e => ({
                                title: e.category?.label,
                                thumbnailUrl: getS3URL(e.thumbUrl || e.category?.thumbUrl, isMobile ? "384x288" : "180x288"),
                                targetThumbnail: e.category?.slug,
                                slug: e.category?.slug,
                            }))
                            ?.sort((a, b) => {
                                const aIndex = orderMap.get(a.slug) ?? 999;
                                const bIndex = orderMap.get(b.slug) ?? 999;
                                return aIndex - bIndex;
                            })}
                        galleryTitle={groupCategory.title}
                        columnInRow={groupCategory?.children?.length}
                    />
                ))}
            </div>
            {/* <div className={`relative w-full max-w-[1192px] px-11 bg-[#F9FAFB] ${isMobile ? "pt-6" : "pt-20"} pb-20`}>
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 mt-4`}>
                    <div className={`flex flex-col w-full min-h-[120px] max-w-[320px] ${isMobile ? "flex-center" : ""}`}>
                        <div className="text-blue-900 font-merr-h1">Đánh giá xếp hạng (2023)</div>
                    </div>
                    {statisticsData.items.map((info, idx) => {
                        return <StatisticInfo key={idx} info={info} />;
                    })}
                </div>
            </div> */}
            <div className="w-full max-w-[1192px] px-4">
                <span className="text-blue-900 font-merr-slice">Sự kiện địa phương</span>
                <ShowDetailEvent events={events} status={statusEventAuthor} />
                {events.length != 0 && more && (
                    <Button
                        color="primary"
                        loading={statusEventAuthor == "loading" || statusMore == "loading"}
                        variant="filled"
                        className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6"
                        onClick={handleFetchMoreItem}
                    >
                        {t("share.seen_more")}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default ClientCommopment;
