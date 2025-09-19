import { LayoutMain } from "../layout";
import HeaderHPVN from "./header";
import ModelShareLink from "../../../components/client/ModelShareLink";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { ICategory } from "@/models/category";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { IPageSidebarSetting } from "@/models/websetting";

export default async function LayoutHappy({
    children,
    menu = true,
    pageSidebar = null,
}: {
    children?: any;
    menu?: boolean;
    pageSidebar?: IPageSidebarSetting;
}) {
    const category = await getCategoryBySlug("happy-vietnam");

    const menuSidebar: IMenuSidebar = {
        name: "Việt Nam Hạnh Phúc",
        value: "/",
        domain: MAP_WEB_DOMAIN.HAPPY,
        target: "_blank",
        children: [
            {
                name: "Happy Vietnam 2025",
                value: "/#happy-2025",
                domain: MAP_WEB_DOMAIN.HAPPY,
                target: "_blank",
                children: [
                    {
                        name: "Bình chọn Ảnh",
                        value: "/vote/#happy-2025",
                        domain: MAP_WEB_DOMAIN.HAPPY,
                        target: "_self",
                    },
                    {
                        name: "Bình chọn Ảnh bộ",
                        value: "/vote/album/#happy-2025",
                        domain: MAP_WEB_DOMAIN.HAPPY,
                        target: "_self",
                    },
                    {
                        name: "Bình chọn Video",
                        value: "/vote/video/#happy-2025",
                        domain: MAP_WEB_DOMAIN.HAPPY,
                        target: "_self",
                    },
                ],
            },
            {
                name: "Happy Nghệ An",
                value: "/",
                domain: MAP_WEB_DOMAIN.NGHEAN,
                target: "_blank",
            },
            {
                name: "Happy Đắk Lắk",
                value: "/",
                domain: MAP_WEB_DOMAIN.DAKLAK,
                target: "_blank",
            },
            {
                name: "Happy Tây Ninh",
                value: "/",
                domain: MAP_WEB_DOMAIN.TAYNINH,
                target: "_blank",
            },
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
                {category && (
                    <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                        <div className="font-merr-h2-strong color-title">{category?.label}</div>
                        <div className="font-merr-body-1 cinfo mt-2">{category?.description}</div>
                    </div>
                )}
                {menu && <HeaderHPVN />}
                {children}
            </div>
        </LayoutMain>
    );
}
