import { getMetaSeo } from "@/utils/metaseo-utils";

import { getPageBySlug } from "@/modules/pages/get-page";
import LayoutHappy from "../layout-happy";
import AwardDetail from "./AwardDetail";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    const metaSeo = getMetaSeo({
        type: "article",
        other: {
            "article:publisher": "https://www.facebook.com/congthongtinvietnam",
        },
    });
    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const page = await getPageBySlug("happy-vietnam");

    return (
        <LayoutHappy pageSidebar={page?.setting?.sidebar}>
            <AwardDetail />
        </LayoutHappy>
    );
}
