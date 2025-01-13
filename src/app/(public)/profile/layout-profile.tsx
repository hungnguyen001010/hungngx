import { LayoutMain } from "../layout";
import LayoutClient from "./layout-client";

export default function LayoutProfile({ children }: { children: React.ReactNode }) {
    return (
        <LayoutMain sidebar={false}>
            <LayoutClient>{children}</LayoutClient>
        </LayoutMain>
    );
}
