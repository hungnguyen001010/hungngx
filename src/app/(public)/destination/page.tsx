import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { notFound } from "next/navigation";
import { getTopDestination } from "@/modules/authors/get-author";
import { LayoutMain } from "../layout";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const topDestination = await getTopDestination();
    console.log("topDestination", topDestination);
    if (!topDestination) {
        return notFound();
    }
    return (
        <LayoutMain hero={true}>
            <ClientCommopment topDestination={topDestination} />
        </LayoutMain>
    );
}
