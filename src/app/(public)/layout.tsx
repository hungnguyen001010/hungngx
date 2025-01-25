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

export async function LayoutMain({
    children,
    customHero = null,
    hero = false,
    sidebar = true,
}: {
    children?: React.ReactNode;
    hero?: boolean;
    sidebar?: boolean;
    customHero?: React.ReactNode;
}) {
    let postHeros = null;
    if (hero) {
        postHeros = (await getPostByCategories(["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20" ,"0599256757e84a2b9506a0d7367f24a2"], 18))?.slice(0,6);
    }

    return (
        <div className="w-full">
            {hero && postHeros ? (
                <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">
                    <HeroSection posts={postHeros} />
                </div>
            ) : null}
            {customHero && <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">{customHero}</div>}
            <Row wrap={false} className="w-full">
                {sidebar && <Sidebar />}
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
