import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import HeaderHPVN from "../header";
import Vote from "./client";
import LayoutHappy from "../layout-happy";
import ClientCommopment from "./client";
import { getHpvnEventDetail } from "@/modules/hpvn/get-hpvn";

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
            <ClientCommopment happyEvent={happyEvent} pageType="PHOTO" />
        </LayoutHappy>
    );
}
