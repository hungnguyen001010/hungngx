import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { getHpvnEventDetail } from "@/modules/hpvn/get-hpvn";
import { LayoutMain } from "../../../layout";
import HeaderHPVN from "../../header";
import MenuContestEntry from "./../menu-contest";
import LayoutHappy from "../../layout-happy";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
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
            <div className="w-full">
                <MenuContestEntry happyEvent={happyEvent}>
                    <ClientCommopment happyEvent={happyEvent} />
                </MenuContestEntry>
            </div>
        </LayoutHappy>
    );
}
