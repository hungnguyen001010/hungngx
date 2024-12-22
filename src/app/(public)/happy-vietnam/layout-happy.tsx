import { LayoutMain } from "../layout";
import HeaderHPVN from "./header";
import ModelShareLink from "./ModelShareLink";

export default function LayoutHappy({ children, menu = true }) {
    return (
        <LayoutMain>
            <div className='w-full'>
                {menu && <HeaderHPVN />}
                {children}
                <ModelShareLink />
            </div>
        </LayoutMain>
    )
}