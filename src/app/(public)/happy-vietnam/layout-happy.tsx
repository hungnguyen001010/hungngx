import { LayoutMain } from "../layout";
import HeaderHPVN from "./header";
import ModelShareLink from "../../../components/client/ModelShareLink";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IPageSidebarSetting } from "@/models/page";

export default function LayoutHappy({ children, menu = true, pageSidebar = null }: { children?: any; menu?: boolean; pageSidebar?: IPageSidebarSetting }) {
    const menuSidebar: IMenuSidebar = {
        name: "Việt Nam Hạnh Phúc",
        value: "/",
        domain: MAP_WEB_DOMAIN.HAPPY,
        target: "_blank",
        children: [
            {
                name: "Happy Vietnam 2024",
                value: "/#happy-2024",
                domain: MAP_WEB_DOMAIN.HAPPY,
                target: "_blank",
            },
            {
                name: "Happy Vietnam 2023",
                value: "/#happy-2023",
                domain: MAP_WEB_DOMAIN.HAPPY,
                target: "_blank",
            },
        ],
    };

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={pageSidebar}>
            <div className="w-full">
                <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                    <div className="font-merr-h2-strong color-title">Mạng xã hội Happy Vietnam</div>
                    <div className="font-merr-body-1 cinfo mt-2">
                        Là diễn đàn rộng mở để mọi người sử dụng nền tảng đăng tải, chia sẻ hình ảnh và video; tham gia các cuộc thi ảnh và video trực tuyến.
                    </div>
                </div>
                {menu && <HeaderHPVN />}
                {children}
            </div>
        </LayoutMain>
    );
}
