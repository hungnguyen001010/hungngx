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

export async function LayoutMain({
    children,
    customHero = null,
    hero = [],
    sidebar = true,
    sidebarMenu = null,
    menuSidebar = null,
}: {
    children?: React.ReactNode;
    hero?: string[];
    sidebar?: boolean;
    customHero?: React.ReactNode;
    sidebarMenu?: { name: string; value: string }[];
    menuSidebar?: IMenuSidebar;
}) {
    let postHeros = null;
    if (hero && hero.length > 0) {
        postHeros = (await getPostByCategories(hero, 18))?.slice(0, 6);
    }

    return (
        <div className="w-full">
            {hero && hero.length > 0 && postHeros ? (
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postHeros} />
                </div>
            ) : null}
            {customHero && <div className="min-h-hero w-full max-h-hero d-flex">{customHero}</div>}
            <Row wrap={false} className="w-full">
                {sidebar && <Sidebar menu={sidebarMenu} menuSidebar={menuSidebar} />}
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
            <div className="w-full">
                <Menu />
            </div>
            {children}
            <Footer footerItems={footerItems} />
        </main>
    );
}
