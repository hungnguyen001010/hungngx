import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import { getMetaSeo } from "@/utils/metaseo-utils";

import { getHpvnEventDetail, getHpvnHome } from "@/modules/hpvn/get-hpvn";
import LayoutHappy from "../../layout-happy";
import ClientCommopment from "../client";

export async function generateMetadata() {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const happyEvent = await getHpvnEventDetail("happy-2025");
    if (!happyEvent) {
        return notFound();
    }

    return (
        <LayoutHappy>
            <ClientCommopment happyEvent={happyEvent} pageType="PHOTO_ALBUM" />
        </LayoutHappy>
    );
}
