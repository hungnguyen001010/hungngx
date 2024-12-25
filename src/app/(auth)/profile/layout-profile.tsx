'use client';

import ModelLogin from "@/components/client/ModelLogin";
import LeftNavBar from "./LeftNavBar";
import ModelShareLink from "@/components/client/ModelShareLink";

export default function LayoutProfile({ children }) {
    return (
        <div className='w-full' >
            <div className="flex mt-5">
                <div className="w-[256px]">
                    <LeftNavBar />
                </div>
                <div className="flex-1">
                    {children}
                </div>
            </div>
            <ModelLogin />
            <ModelShareLink />
        </div>
    );
}
