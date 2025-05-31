import Header from "@/layouts/original/components/Header";
import { Col, Row } from "antd";
import Sidebar from "@/layouts/original/components/Sidebar/Sidebar";
import Footer from "@/layouts/original/components/Footer";
import HeroSection from "@/layouts/original/components/HeroSection/HeroSection";
import { getPostByCategories, getPostByCategory, getPostByCategoryAndChild, getPostByTag, getPostByTagAndChild, getPostByTags } from "@/modules/pages/get-post";
import ContestEntryDetailPost from "./happy-vietnam/_components/ContestEntryDetail/Post";
import ModelLogin from "../../components/client/ModelLogin";
import ModelShareLink from "../../components/client/ModelShareLink";
import { getLang } from "@/utils/vlang";
import { getMenu } from "@/modules/globals/get-menu";
import { getFooter } from "@/modules/globals/get-setting";
import ModelVideoLink from "@/components/client/ModelVideoLink";
import { IMenuSidebar } from "@/models/types";
import Navigation from "@/layouts/original/components/Navigation";
import { getTagBySlug } from "@/modules/tags/get-tag";
import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { IPageSidebarSetting } from "@/models/websetting";

export async function NewsSectionTag({ slug, id, limit }: { slug: string; id?: string; child?: number; limit?: number }) {
    let postTag = null;
    if (!id || id.length <= 0) {
        postTag = await getTagBySlug(slug);
        id = postTag?.tagId;
    }

    const postRes = await getPostByTagAndChild(id, limit);

    return <NewsSectionHome type="tag" categoryInfo={postRes?.tag} posts={postRes?.listNewsPage || []} />;
}

export async function NewsSectionCategory({ slug, id, child, limit, tick }: { slug?: string; id?: string; child?: number; limit?: number; tick?: number }) {
    let postCate = null;
    if (!id || id.length <= 0) {
        postCate = await getCategoryBySlug(slug);
        id = postCate?.categoryId;
    }

    const postRes = await getPostByCategoryAndChild(id, limit, child, tick);

    return <NewsSectionHome type="category" categoryInfo={postRes?.category} posts={postRes?.listNewsPage || []} />;
}

export async function NewsSectionPage({ slug, id, child, limit, tick }: { slug?: string; id?: string; child?: number; limit?: number; tick?: number }) {
    let postCate = null;
    if (!id || id.length <= 0) {
        postCate = await getCategoryBySlug(slug);
        id = postCate?.categoryId;
    }

    const postRes = await getPostByCategoryAndChild(id, limit, child, tick);

    return <NewsSectionHome type="pag" categoryInfo={postRes?.category} posts={postRes?.listNewsPage || []} />;
}

export async function NewsSection({
    id,
    slug,
    type,
    child,
    limit,
    tick,
}: {
    id?: string;
    slug?: string;
    type: string;
    child?: number;
    limit?: number;
    tick?: number;
}) {
    if (type == "category") {
        return <NewsSectionCategory id={id} slug={slug} child={child} limit={limit} tick={tick} />;
    }
    if (type == "page") {
        return <NewsSectionPage id={id} slug={slug} child={child} limit={limit} tick={tick} />;
    }
    if (type == "tag") {
        return <NewsSectionTag id={id} slug={slug} limit={limit} />;
    }
    return <div></div>;
}

export async function LayoutMain({
    children,
    customHero = null,
    hero = [],
    sidebar = true,
    menuSidebar = null,
    pageSidebar = null,
    tick,
}: {
    children?: React.ReactNode;
    hero?: string[];
    sidebar?: boolean;
    customHero?: React.ReactNode;
    menuSidebar?: IMenuSidebar;
    pageSidebar?: IPageSidebarSetting;
    tick?: number;
}) {
    let postHeros = null;
    if (hero && hero.length > 0) {
        postHeros = (await getPostByCategories(hero, 18, 0, null, tick))?.slice(0, 6)?.sort((a, b) => 0.5 - Math.random());
    }

    return (
        <div className="w-full">
            <div className="w-full">
                <Navigation menuSidebar={menuSidebar} pageSidebar={pageSidebar} />
            </div>
            {hero && hero.length > 0 && postHeros ? (
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postHeros} lazy={false} />
                </div>
            ) : null}
            {customHero && <div className="min-h-hero w-full max-h-hero d-flex">{customHero}</div>}
            <Row wrap={false} className="w-full">
                {sidebar && (!pageSidebar || pageSidebar?.type != "OFF") && <Sidebar menuSidebar={menuSidebar} pageSidebar={pageSidebar} />}
                <Col flex="auto" className="w-full">
                    {children}
                </Col>
            </Row>
            <ModelLogin />
            <ModelShareLink />
            <ModelVideoLink />
            <ContestEntryDetailPost />
        </div>
    );
}

export default async function LandingLayout({ children }: { children: React.ReactNode }) {
    const vLang = getLang();

    return (
        <main className="flex min-h-screen flex-col items-center">
            <Header vLang={vLang} />
            {children}
            <Footer />
        </main>
    );
}

export const VietnamStoreIframe = () => {
    return (
        <div className="w-full session-width">
            <a href="https://www.vietnam.vn/store/">
                <h2 className="font-merr-title color-title mx-6">Book Store</h2>
            </a>
            <iframe
                src="https://www.vietnam.vn/store/box-vietnam/"
                title="Vietnam Store"
                loading="lazy"
                className="w-full border-none h-[850px] md:h-[1350px] lg:h-[900px]"
            />
        </div>
    );
};

export const VideoLive = () => {
    return (
        <div className="w-full session-width mb-5">
            <h2 className="font-merr-title color-title text-center mx-6">
                TRỰC TIẾP: LỄ DUYỆT BINH KỶ NIỆM 80 NĂM NGÀY CHIẾN THẮNG TRONG CHIẾN TRANH VỆ QUỐC VĨ ĐẠI
            </h2>
            <iframe
                src="https://www.youtube.com/embed/bkdbQGeUh14?si=iuxQVNzEwNL2EEZu"
                title="TRỰC TIẾP: LỄ DUYỆT BINH KỶ NIỆM 80 NĂM NGÀY CHIẾN THẮNG TRONG CHIẾN TRANH VỆ QUỐC VĨ ĐẠI"
                loading="lazy"
                className="w-full border-none h-[450px] md:h-[600px]"
                allowFullScreen
            />
        </div>
    );
};
