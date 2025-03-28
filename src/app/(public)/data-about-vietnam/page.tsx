import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { LayoutMain, NewsSection } from "../layout";
import { getCategoryTreeData } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { getPageSEO } from "@/modules/globals/get-setting";
import { getLinkByLang, getLinkVietnamPage } from "@/utils/url-utils";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IMenuSidebar } from "@/models/types";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";

export async function generateMetadata() {
    const slug = "data";
    const pageSEO = await getPageSEO("/" + slug);
    const vlang = getLang();

    const metaSeo = getMetaSeo({
        ...pageSEO,
        url: getLinkByLang(slug, vlang),
        type: "website",
    });

    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const listData = await getCategoryTreeData();
    const page = await getPageBySlug("data-about-vietnam");
    const category = await getCategoryBySlug("data");

    if (!category) {
        return notFound();
    }
    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const menuSidebar: IMenuSidebar = {
        name: "Data",
        value: "/data",
        domain: MAP_WEB_DOMAIN.VIETNAM,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };

    if (!listData) {
        return notFound();
    }

    return (
        <LayoutMain menuSidebar={menuSidebar} pageSidebar={page?.setting?.sidebar}>
            <LDJson category={category} />
            <div className="v-page">
                <div className="v-container">
                    <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                    <h2 className="text-center font-merr-body-1 cinfo px-4 md:px-20 lg:px-60 pb-10 md:pb-14">{category?.description}</h2>
                </div>
                <ClientCommopment listData={listData} />
                <div className="v-container">
                    <NewsSection slug="documents" id="aa56b7e5430c4152b707acf674c13379" type={"category"} child={1} limit={24} />
                    <NewsSection slug="painting" id="ff689e94e5064eee87f496c93e839105" type={"category"} child={1} limit={24} />
                    <NewsSection slug="videos-about-vietnam" id="ef7ebc1716434496a54346f204b7d100" type={"category"} child={1} limit={24} />
                    <NewsSection
                        slug="giai-thuong-toan-quoc-ve-thong-tin-doi-ngoai"
                        id="b4f97d6ac66e4d11909a977b7b2fc413"
                        type={"category"}
                        child={1}
                        limit={24}
                    />
                    <NewsSection slug="grand-prix-of-binh-dinh-vietnam" id="6287d16a6c7e4419a1825c82f36244f3" type={"category"} child={1} limit={24} />
                </div>
            </div>
        </LayoutMain>
    );
}
