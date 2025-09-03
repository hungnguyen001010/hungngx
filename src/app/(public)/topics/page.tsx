import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { LayoutMain, NewsSection } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IMenuSidebar } from "@/models/types";
import { getPageBySlug } from "@/modules/pages/get-page";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";

export async function generateMetadata() {
    const category = await getCategoryBySlug("topics");
    const vlang = getLang();

    if (!category) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("topics", vlang),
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
    const page = await getPageBySlug("topics");

    const category = await getCategoryBySlug("topics");

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const menuSidebar: IMenuSidebar = {
        name: "Chủ đề",
        value: "/topics",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <LDJson slug="topics" category={category} />
            <div
                style={{
                    background: category?.thumbUrl
                        ? `linear-gradient(rgb(255 255 255 / 30%), rgb(255 255 255 / 100%)), url(${getS3URL(category?.thumbUrl)})`
                        : "",
                    backgroundSize: "100% 900px",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top",
                    minHeight: "900px",
                }}
            >
                <div className="v-page">
                    <div className="w-full session-width">
                        <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                        <h2 className="text-center font-merr-body-1 cinfo px-4 md:px-20 lg:px-56 pb-8 md:pb-10">{category?.description}</h2>
                        <NewsSection slug="80-nam-ngay-truyen-thong-nganh-van-hoa" type="tag" limit={18} />
                        <NewsSection slug="diem-chuan-dai-hoc" type="tag" limit={18} />
                        <NewsSection slug="tong-bi-thu-to-lam-va-phu-nhan-tham-cap-nha-nuoc-han-quoc" type="tag" limit={18} />
                        <NewsSection slug="cung-co-quan-he-huu-nghi-truyen-thong-giua-viet-nam-voi-cac-ban-be-chau-phi" type="tag" limit={18} />
                        <NewsSection slug="hoi-nghi-cac-chu-tich-quoc-hoi-the-gioi-lan-thu-6" type="tag" limit={18} />
                        <NewsSection slug="sap-xep-lai-giang-son" type="tag" limit={18} />
                        <NewsSection slug="le-hoi-phao-hoa-quoc-te-da-nang" type="tag" limit={18} />
                        <NewsSection slug="thu-tuong-tham-du-hoi-nghi-thuong-dinh-brics-mo-rong-va-hoat-dong-song-phuong-tai-brazil" type="tag" limit={18} />
                        <NewsSection slug="lien-hoan-phim" type="tag" limit={18} />
                        <NewsSection slug="ky-nguyen-vuon-minh" type="tag" limit={18} />
                        <NewsSection slug="chuyen-cong-tac-chau-au-cua-thu-tuong-pham-minh-chinh" type="tag" limit={18} />
                        <NewsSection slug="tong-thong-hungary-va-phu-nhan-tham-chinh-thuc-viet-nam" type="tag" limit={18} />
                        <NewsSection slug="tong-thong-phap-va-phu-nhan-tham-viet-nam" type="tag" limit={18} />
                        <NewsSection slug="thu-tuong-tham-malaysia-va-du-hoi-nghi-cap-cao-asean-lan-thu-46" type="tag" limit={18} />
                        <NewsSection slug="ky-hop-thu-9-quoc-hoi-khoa-xv" type="tag" limit={18} />
                        <NewsSection slug="100-nam-ngay-bao-chi-cach-mang-viet-nam" type="tag" limit={18} />
                        <NewsSection slug="tong-bi-thu-tham-4-nuoc-ban-be-truyen-thong" type="tag" limit={18} />
                        <NewsSection slug="nguyen-chu-tich-nuoc-tran-duc-luong" type="tag" limit={18} />
                        <NewsSection slug="135-nam-ngay-sinh-chu-tich-ho-chi-minh" type="tag" limit={18} />
                        <NewsSection slug="thu-tuong-thai-lan-tham-viet-nam" type="tag" limit={18} />
                        <NewsSection slug="dai-le-vesak-2025" type="tag" limit={18} />
                        <NewsSection slug="chu-tich-nuoc-trung-quoc-tap-can-binh" type="tag" limit={18} />
                        <NewsSection slug="gio-to-hung-vuong" type="tag" limit={18} />
                        <NewsSection slug="50-nam-thong-nhat-dat-nuoc" type="tag" limit={18} />
                        <NewsSection slug="nam-du-lich-quoc-gia-hue-2025" type="tag" limit={18} />
                        <NewsSection slug="tet-at-ty-2025" type="tag" limit={18} />
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
