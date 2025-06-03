import { notFound } from "next/navigation";
import { getAuthorById } from "@/modules/authors/get-author";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import HeaderHPVN from "../header";
import Vote from "./client";
import LayoutHappy from "../layout-happy";
import ClientVoteCommopment from "./client";
import { getHpvnHome } from "@/modules/hpvn/get-hpvn";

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
            <ClientVoteCommopment hpvnEvents={hpvnEvents} pageType="PHOTO" />
        </LayoutHappy>
    );
}
