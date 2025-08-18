import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";

import { LayoutMain, NewsSection } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang } from "@/utils/url-utils";
import { getPostByCategory } from "@/modules/pages/get-post";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";
import { BannerBottom, BannerTop } from "@/components/CustomTemplate/Banner";
import { CustomSectionCategory } from "@/components/CustomTemplate/layout";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import MultimediaCustom from "@/components/CustomTemplate/Multimedia";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN } from "@/common/constant";

export async function generateMetadata() {
    const category = await getCategoryBySlug("ky-niem-80-nam-cach-mang-thang-8-va-quoc-khanh-2-9");

    if (!category) {
        return getMetaSeo();
    }
    const vlang = getLang();

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("ky-niem-80-nam-cach-mang-thang-8-va-quoc-khanh-2-9", vlang),
            type: "article",
            other: {
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
        },
        category?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const page = await getPageBySlug("ky-niem-80-nam-cach-mang-thang-8-va-quoc-khanh-2-9");
    const category = await getCategoryBySlug("ky-niem-80-nam-cach-mang-thang-8-va-quoc-khanh-2-9");
    const categoryImg = await getCategoryBySlug("anh-80-nam-quoc-khanh-2-9");

    if (!category) {
        return notFound();
    }
    const titleBg = "/images/custom/title-bg.png";
    return (
        <LayoutMain pageSidebar={page?.setting?.sidebar}>
            <LDJson category={category} />
            <div className="v-page bg-[#FFFCE8]">
                <BannerTop category={category} imgDesk="/images/custom/banner-2-9-desktop.png" imgMb="/images/custom/banner-2-9-mobile.png" />
                <div className="w-full session-width ">
                    <CustomSectionCategory slug="tin-tuc-80-nam-quoc-khanh-2-9" child={1} limit={30} titleBg={titleBg} />
                </div>
                <MultimediaCustom category={categoryImg} titleBg={titleBg} />
                <div className="w-full session-width">
                    <CustomSectionCategory slug="dau-an-80-nam" child={1} limit={30} titleBg={titleBg} />
                    <CustomSectionCategory slug="video-80-nam-quoc-khanh-2-9" child={1} limit={30} titleBg={titleBg} />
                </div>
                <BannerBottom img="/images/custom/footer-2-9.png" />
            </div>
        </LayoutMain>
    );
}
