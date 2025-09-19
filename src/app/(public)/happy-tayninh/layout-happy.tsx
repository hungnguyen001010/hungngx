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
    const menuSidebar: IMenuSidebar = {
        name: "Happy Tây Ninh",
        value: "/",
        domain: MAP_WEB_DOMAIN.TAYNINH,
        target: "_blank",
        children: [
            {
                name: "Bình chọn Ảnh",
                value: "/vote#happy-2025",
                domain: MAP_WEB_DOMAIN.TAYNINH,
                target: "_self",
            },
            {
                name: "Bình chọn Video",
                value: "/vote/video#happy-2025",
                domain: MAP_WEB_DOMAIN.TAYNINH,
                target: "_self",
            },
            {
                name: "Bình chọn Bộ Ảnh",
                value: "/vote/album#happy-2025",
                domain: MAP_WEB_DOMAIN.TAYNINH,
                target: "_self",
            },
        ],
    };

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={pageSidebar}>
            <div className="w-full">
                <div className="text-center pt-6 md:pt-8 lg:pt-10 px-4 md:px-20 lg:px-60 pb-10 md:pb-14">
                    <div className="font-merr-h2-strong color-title">Happy Tây Ninh</div>
                </div>

                {menu && <HeaderHPVN />}
                {children}
            </div>
        </LayoutMain>
    );
}
