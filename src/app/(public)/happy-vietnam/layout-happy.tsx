import { LayoutMain } from "../layout";
import HeaderHPVN from "./header";
import ModelShareLink from "../../../components/client/ModelShareLink";

export default function LayoutHappy({ children, menu = true }) {
    return (
        <LayoutMain>
            <div className='w-full'>
                {menu && <HeaderHPVN />}
                {children}
            </div>
        </LayoutMain>
    )
}