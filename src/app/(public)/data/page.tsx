import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    return (
        <LayoutMain>
            <ClientCommopment />
        </LayoutMain>
    );
}
