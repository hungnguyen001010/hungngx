import { LayoutMain } from "../layout";
import HeaderHPVN from "./header";
import ModelShareLink from "../../../components/client/ModelShareLink";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export default function LayoutHappy({ children, menu = true }) {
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
        <LayoutMain menuSidebar={menuSidebar}>
            <div className="w-full">
                {menu && <HeaderHPVN />}
                {children}
            </div>
        </LayoutMain>
    );
}
