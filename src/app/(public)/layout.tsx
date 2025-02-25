import Header from "@/layouts/original/components/Header";
import Menu from "@/components/common/menu";
import { Col, Row } from "antd";
import Sidebar from "@/layouts/original/components/Sidebar/Sidebar";
import Footer from "@/layouts/original/components/Footer";
import HeroSection from "@/layouts/original/components/HeroSection/HeroSection";
import { getPostByCategories } from "@/modules/pages/get-post";
import ContestEntryDetailPost from "./happy-vietnam/_components/ContestEntryDetail/Post";
import ModelLogin from "../../components/client/ModelLogin";
import ModelShareLink from "../../components/client/ModelShareLink";
import { getLang } from "@/utils/vlang";
import { getMenu } from "@/modules/globals/get-menu";
import { getFooter } from "@/modules/globals/get-setting";
import ModelVideoLink from "@/components/client/ModelVideoLink";
import { IMenuSidebar } from "@/models/types";
import Navigation from "@/layouts/original/components/Navigation";
import { IPageSidebarSetting } from "@/models/page";

export async function LayoutMain({
    children,
    customHero = null,
    hero = [],
    sidebar = true,
    menuSidebar = null,
    pageSidebar = null,
}: {
    children?: React.ReactNode;
    hero?: string[];
    sidebar?: boolean;
    customHero?: React.ReactNode;
    menuSidebar?: IMenuSidebar;
    pageSidebar?: IPageSidebarSetting;
}) {
    let postHeros = null;
    if (hero && hero.length > 0) {
        postHeros = (await getPostByCategories(hero, 18))?.slice(0, 6)?.sort((a, b) => 0.5 - Math.random());
    }
    const menuItems = await getMenu();

    return (
        <div className="w-full">
            <div className="w-full">
                <Navigation menuItems={menuItems} menuSidebar={menuSidebar} pageSidebar={pageSidebar} />
            </div>
            {hero && hero.length > 0 && postHeros ? (
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postHeros} />
                </div>
            ) : null}
            {customHero && <div className="min-h-hero w-full max-h-hero d-flex">{customHero}</div>}
            <Row wrap={false} className="w-full">
                {sidebar && (!pageSidebar || pageSidebar?.type != "OFF")  && <Sidebar menuSidebar={menuSidebar} pageSidebar={pageSidebar} />}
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
    const footerItems = await getFooter();

    return (
        <main className="flex min-h-screen flex-col items-center">
            <Header vLang={vLang} />
            {children}
            <Footer footerItems={footerItems} />
        </main>
    );
}
