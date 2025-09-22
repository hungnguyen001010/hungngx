import { getMetaSeo } from "@/utils/metaseo-utils";
import LatestNews from "./_components/LatestNews";
import LayoutHappy from "./layout-happy";
import ClientCommopment from "./client";
import { IHpvnEvent } from "@/models/hpvn";
import { getHpvnHome } from "@/modules/hpvn/get-hpvn";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { redirect } from "next/navigation";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    const metaSeo = getMetaSeo({
        type: "article",
        other: {
            "article:publisher": "https://www.facebook.com/congthongtinvietnam",
        },
    });
    return {
        ...metaSeo,
    };
}

export default function Page() {
    redirect("/happy-tayninh/contest-entry/photo-contest");
}
