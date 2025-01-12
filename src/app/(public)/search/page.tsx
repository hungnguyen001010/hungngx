import { LayoutMain } from "../layout";
import ClientCommopment from "./client";

export default async function Page() {
    return (
        <LayoutMain hero={false}>
            <ClientCommopment />
        </LayoutMain>
    );
}
