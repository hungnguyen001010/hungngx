import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import { getMetaSeo } from "@/utils/metaseo-utils";

import { getHpvnHome } from "@/modules/hpvn/get-hpvn";
import LayoutHappy from "../../layout-happy";
import ClientCommopment from "../client";

export async function generateMetadata() {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const hpvnEvents = await getHpvnHome();

    if (!hpvnEvents) {
        return notFound();
    }

    return (
        <LayoutHappy>
            <ClientCommopment hpvnEvents={hpvnEvents} pageType="PHOTO_ALBUM" />
        </LayoutHappy>
    );
}
