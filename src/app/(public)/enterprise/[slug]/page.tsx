import { notFound } from "next/navigation";
import { MAP_WEB_DOMAIN } from "../../../../common/constant";
import { IMenuSidebar } from "../../../../models/types";
import { getCategoryBySlug, getCategoryChildByParentId } from "../../../../modules/categories/get-category";
import { getPostByCategory } from "../../../../modules/pages/get-post";
import { getMetaSeo } from "../../../../utils/metaseo-utils";
import { getLinkByLang } from "../../../../utils/url-utils";
import { getLang } from "../../../../utils/vlang";
import EnterpriseNew from "../../_components/NewSection/EnterpriseNew";
import EnterpriseVideoGallery from "../../_components/VideoSection/EnterpriseVideoGallery";
import AwardComponent from "../../_components/award/AwardSection";
import ExchangeRate from "../../_components/exchange/ExchangeRate";
import { LayoutMain } from "../../layout";
import LDJsonEnterprise from "./lgjson";
import IntroSection from "../../_components/IntroSection/Intro";
import Introduce from "../../_components/IntroSection/Introduce";
import Intro from "../../_components/IntroSection/Intro";
import EnterpriseNewsSection from "../../_components/BusinessNews/EnterpriseNewsSection";
import AwardSection from "../../_components/award/AwardSection";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const category = await getCategoryBySlug(slug);

    if (!category) {
        return getMetaSeo();
    }
    const vlang = getLang();

    const metaSeo = getMetaSeo(
        {
            title: category.label,
            description: category?.description,
            image: category?.thumbUrl,
            url: getLinkByLang("category/" + slug, vlang),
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

export default async function Page({ params: { slug = "home" } }) {
    const category = await getCategoryBySlug(slug);
    const categoryVideo = await getCategoryBySlug("video-agribank");
    const categoryAward = await getCategoryBySlug("award-agribank");

    const postsVideo = await getPostByCategory(categoryVideo.categoryId, 4);
    const postsAward = await getPostByCategory(categoryAward.categoryId);

    if (!category) {
        return notFound();
    }

    const categoryChild = await getCategoryChildByParentId(category?.categoryId);

    const categoryIds = [category.categoryId]?.concat(categoryChild?.map(e => e.categoryId) || []);

    const posts = await getPostByCategory(category.categoryId, 24);

    const menuSidebar: IMenuSidebar = {
        name: category?.label,
        value: category.slug,
        domain: MAP_WEB_DOMAIN.CATEGORY,
        children: categoryChild?.map(c => ({ domain: MAP_WEB_DOMAIN.CATEGORY, name: c.label, value: c.slug })),
    };
    return (
        <LayoutMain hero={categoryIds} menuSidebar={menuSidebar} pageSidebar={category?.setting?.sidebar}>
            <LDJsonEnterprise category={category} />

            <div className="v-page">
                <div className=" w-full session-width">
                    <Introduce description={category?.description || "description"} />
                    <Intro />
                </div>
                <div className="w-full text-center bg-rose-50 py-14">
                    <div className="container mx-auto px-4">
                        <AwardSection />
                        <ExchangeRate />
                    </div>
                </div>
                <div className="w-full session-width">
                    <EnterpriseNewsSection />
                    <EnterpriseVideoGallery title={categoryVideo?.description || "Video"} postsVideo={postsVideo} />
                    <EnterpriseNew category={category} posts={posts} />
                </div>
            </div>
        </LayoutMain>
    );
}
