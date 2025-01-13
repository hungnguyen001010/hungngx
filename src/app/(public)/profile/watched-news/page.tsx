import React from "react";
import LayoutProfile from "../layout-profile";
import WatchedNews from "../WatchedNews";

export default async function Page() {
    return (
        <LayoutProfile>
            <WatchedNews />
        </LayoutProfile>
    );
}
