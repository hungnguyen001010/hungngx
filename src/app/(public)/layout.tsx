import Header from "@/layouts/original/components/Header";
import Menu from "@/components/common/menu";
import { Col, Row } from "antd";
import Sidebar from "@/layouts/original/components/Sidebar";
import Footer from "@/layouts/original/components/Footer";
import HeroSection from "@/layouts/original/components/HeroSection/HeroSection";
import { getPostByCategories } from "@/modules/pages/get-post";
import ContestEntryDetailPost from "./happy-vietnam/ContestEntryDetail/Post";
import ModelLogin from "../../components/client/ModelLogin";
import ModelShareLink from "../../components/client/ModelShareLink";
import { getLang } from "@/utils/vlang";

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
        postHeros = await getPostByCategories(["0599256757e84a2b9506a0d7367f24a2", "a06d17f7097845f99f398a3072c3c1fd"], 6);
    }

    return (
        <div className="w-full">
            <Menu />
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
