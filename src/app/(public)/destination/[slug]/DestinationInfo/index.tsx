import MapView from "./MapView";
import VitriIcon from "../icon/VitriIcon";
import NgayThanhLapIcon from "../icon/NgayThanhLapIcon";
import DonViHanhChinhIcon from "../icon/DonViHanhChinhIcon";
import DienTichIcon from "../icon/DienTichIcon";
import DanSoIcon from "../icon/DanSoIcon";
import MatDoDanSoIcon from "../icon/MatDoDanSoIcon";
import KhiHauIcon from "../icon/KhiHauIcon";
import DacDiemTuNhienIcon from "../icon/DacDiemTuNhienIcon";
import LichSuHinhThanhIcon from "../icon/LichSuHinhThanhIcon";
import { IAuthor } from "@/models/author";
import { FC } from "react";
import InfoItem from "./InfoItem";
import { IDestinationInfoItem } from "@/models/destination";
import MapDestination from "./MapDestination";

interface Props {
    destination: IAuthor;
}
const DestinationInfo: FC<Props> = ({ destination }) => {
    const sectionData: IDestinationInfoItem[] = [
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
            icon: <MatDoDanSoIcon />,
            label: "Mật độ dân cư",
            value: destination?.info?.matdodanso + " " + "người/km²",
        },
        {
            icon: <DonViHanhChinhIcon />,
            label: "Đơn vị hành chính",
            value: destination?.info?.donvihanhchinh,
        },
        {
            icon: <LichSuHinhThanhIcon />,
            label: "Lịch sử hình thành & phát triển",
            value: destination?.info?.lichsuhinhthanh,
            hasDetail: true,
        },
        {
            icon: <DacDiemTuNhienIcon />,
            label: "Đặc điểm tự nhiên",
            value: destination?.info?.dacdiemtunhien,
            hasDetail: true,
        },
        {
            icon: <KhiHauIcon />,
            label: "Khí hậu",
            value: destination?.info?.khihau,
        },
    ];
    if (destination?.slug === "cao-bang") {
        return (
            <div className="mx-4 my-6">
                <MapDestination displayName={destination.displayName} />
                <div className="flex flex-col sm:flex-row">
                    <div className="grid grid-cols-1 md:grid-cols-3 mt-4">
                        {sectionData.map((info, idx) => {
                            const isLastColumn = (idx + 1) % 3 === 0;
                            return (
                                <div key={idx} className="relative flex">
                                    <div className="flex-1">
                                        <InfoItem data={info} />
                                    </div>
                                    {!isLastColumn && <div className="hidden md:block w-px bg-gray-300 h-full absolute mx-4 right-0 top-0 bottom-0" />}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-4 my-6 flex flex-col sm:flex-row">
            <MapView srcMap={`/images/destination/${destination.slug}.png`} />
            <div className={`grid grid-cols-1 md:grid-cols-3 mt-4 sm:max-w-[70%]`}>
                {sectionData.map((info, idx) => {
                    const isLastColumn = (idx + 1) % 3 === 0;
                    return (
                        <div key={idx} className="relative flex">
                            <div className="flex-1">
                                <InfoItem data={info} />
                            </div>

                            {!isLastColumn && <div className="hidden md:block w-px bg-gray-300 h-full absolute mx-4 right-0 top-0 bottom-0" />}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
export default DestinationInfo;
