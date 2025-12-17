import { getMetaSeo } from "@/utils/metaseo-utils";

import LayoutHappy from "../layout-happy";
import { getHpvnHome } from "@/modules/hpvn/get-hpvn";
import { notFound } from "next/navigation";
import TabBar from "./TabBar";

export async function generateMetadata() {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page({}: { params: any }) {
    const hpvnEvents = await getHpvnHome();

    if (!hpvnEvents) {
        return notFound();
    }

    return (
        <LayoutHappy>
            <TabBar data={hpvnEvents} />
        </LayoutHappy>
    );
}
