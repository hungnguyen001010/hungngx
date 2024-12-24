'use client';

import LeftNavBar from "./LeftNavBar";

export default function LayoutProfile({ children }) {
    return (
        <div className='w-full' >
            <div className="flex mt-5">
                <div className="flex-[0_0_25%]">
                    <LeftNavBar />
                </div>
                <div className="flex-1">
                    {children}
                </div>
            </div>
        </div>
    );
}
