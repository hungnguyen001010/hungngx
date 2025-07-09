import { getMetaSeo } from "@/utils/metaseo-utils";
import LayoutHappy from "../../layout-happy";
import ClientCommopment from "./client";
import { getPageBySlug } from "@/modules/pages/get-page";
import { getHpvnEventDetail, getHpvnHome } from "@/modules/hpvn/get-hpvn";
import { notFound } from "next/navigation";

export async function generateMetadata() {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page({
    params: { slug = "" },
    searchParams: { isPreview = "" },
}: {
    params: { slug: string };
    searchParams: { [key: string]: string };
}) {
    if (!slug) {
        return notFound();
    }

    const happyEvent = await getHpvnEventDetail(slug);

    if (!happyEvent) {
        return notFound();
    }

    return (
        <LayoutHappy>
            <ClientCommopment happyEvent={happyEvent} />
        </LayoutHappy>
    );
}
