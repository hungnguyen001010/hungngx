import { LayoutMain } from "../layout";
import ClientCommopment from "./client";

export default async function Page() {
    return (
        <LayoutMain sidebar={false}>
            <ClientCommopment />
        </LayoutMain>
    );
}
