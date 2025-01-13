import React from "react";
import ProfileInfo from "./ProfileInfo";
import LayoutProfile from "./layout-profile";
import { LayoutMain } from "../layout";

export default async function Page() {
    return (
        <LayoutProfile>
            <div className="w-full flex-center">
                <ProfileInfo />
            </div>
        </LayoutProfile>
    );
}
