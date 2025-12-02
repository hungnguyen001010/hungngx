import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export const menuSidebarHappy: IMenuSidebar = {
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
                    name: "Khám phá Ảnh",
                    value: "/vote/#happy-2025",
                    domain: MAP_WEB_DOMAIN.HAPPY,
                    target: "_self",
                },
                {
                    name: "Khám phá Ảnh bộ",
                    value: "/vote/album/#happy-2025",
                    domain: MAP_WEB_DOMAIN.HAPPY,
                    target: "_self",
                },
                {
                    name: "Khám phá Video",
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
