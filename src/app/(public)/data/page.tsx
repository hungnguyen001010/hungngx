import { getMetaSeo } from "@/utils/metaseo-utils";
import ClientCommopment from "./client";
import { LayoutMain } from "../layout";
import { getCategoryTreeData } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";

export async function generateMetadata() {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}

export default async function Page() {
    const listData = await getCategoryTreeData();

    if (!listData) {
        return notFound();
    }

    return (
        <LayoutMain>
            <ClientCommopment listData={listData} />
        </LayoutMain>
    );
}
