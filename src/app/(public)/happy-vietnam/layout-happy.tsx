import { LayoutMain } from "../layout";
import HeaderHPVN from "./header";
import ModelShareLink from "../../../components/client/ModelShareLink";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { ICategory } from "@/models/category";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { IPageSidebarSetting } from "@/models/websetting";
import { menuSidebarHappy } from "@/common/menuSidebarHappy";
import { BannerFooter } from "./_components/LatestNews/Funding";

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

    return (
        <LayoutMain menuSidebar={menuSidebarHappy} pageSidebar={pageSidebar}>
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
