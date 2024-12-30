import { getMenu } from "@/modules/globals/get-menu";
import Navigation from "@/layouts/original/components/Navigation";

export default async function Menu() {
    const menuItems = await getMenu();

    return <Navigation menuItems={menuItems} />;
}
