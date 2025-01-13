import React from "react";
import LayoutProfile from "../layout-profile";
import BookMarkEvents from "../BookMarkEvents";

export default async function Page() {
    return (
        <LayoutProfile>
            <BookMarkEvents />
        </LayoutProfile>
    );
}
