import { LayoutMain } from "../layout";
import ClientCommopment from "./client";

export default async function Page() {
    return (
        <LayoutMain hero={false} sidebar={false}>
            <ClientCommopment />
        </LayoutMain>
    );
}
