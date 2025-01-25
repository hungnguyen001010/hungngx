import { ReactNode } from "react";
import Header from "../original/components/Header";
import Navigation from "../original/components/Navigation";
import HeroSection from "../original/components/HeroSection/HeroSection";
import Sidebar from "../original/components/Sidebar/Sidebar";
import HomeLayout from "../HomeLayout";
import Footer from "../original/components/Footer";

function PostDetailLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header vLang="vi" />
            <Navigation />
            {children}
            <div className="min-h-[51rem] w-full max-h-[51rem] d-flex">{/* <HeroSection posts={posts} /> */}</div>
            <div className="flex flex-1 min-h-screen">
                <Sidebar />
                <div className="flex-1">
                    <HomeLayout></HomeLayout>
                    <Footer />
                </div>
            </div>
        </div>
    );
}

export default PostDetailLayout;
