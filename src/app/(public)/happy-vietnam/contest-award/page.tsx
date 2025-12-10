import { getMetaSeo } from "@/utils/metaseo-utils";

import { getPageBySlug } from "@/modules/pages/get-page";
import LayoutHappy from "../layout-happy";
import AwardDetail from "./AwardDetail";
import { getHpvnHome } from "@/modules/hpvn/get-hpvn";
import { notFound } from "next/navigation";

export async function generateMetadata() {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const hpvnEvents = await getHpvnHome();

    if (!hpvnEvents) {
        return notFound();
    }

    return (
        <LayoutHappy>
            <AwardDetail />
        </LayoutHappy>
    );
}
