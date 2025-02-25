import { getPageBySlug } from "@/modules/pages/get-page";
import { LayoutMain } from "../layout";
import ClientCommopment from "./client";

export default async function Page() {
    const page = await getPageBySlug("contact-us");

    return (
        <LayoutMain sidebar={false} pageSidebar={page?.setting?.sidebar}>
            <ClientCommopment />
        </LayoutMain>
    );
}
