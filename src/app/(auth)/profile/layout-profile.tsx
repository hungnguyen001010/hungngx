"use client";

import ModelLogin from "@/components/client/ModelLogin";
import LeftNavBar from "./LeftNavBar";
import ModelShareLink from "@/components/client/ModelShareLink";
import { useAuth } from "@/providers/auth";
import NavigationProfile from "@/layouts/original/components/NavigationProfile";

export default function LayoutProfile({ children }) {
    const { isMobile } = useAuth();

    return (
        <div className="w-full">
            <div className={`flex mt-5 ${isMobile ? "flex-col" : "flex-row"}`}>
                {isMobile ? (
                    <NavigationProfile />
                ) : (
                    <div className="w-[256px]">
                        <LeftNavBar />
                    </div>
                )}
                <div className={`flex-1 ${isMobile ? "ml-0" : "ml-6"} `}>{children}</div>
            </div>
            <ModelLogin />
            <ModelShareLink />
        </div>
    );
}
