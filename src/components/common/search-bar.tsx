"use client";

import { useAuth } from "@/providers/auth";
import React from "react";
import { GoSearch } from "react-icons/go";
import { useRouter } from "next/navigation";

export interface SearchBarProps {
    placeHolder: string;
    searchBarWidth?: string;
    onSearchClick?: () => void;
}

export function SearchBar(props: SearchBarProps) {
    const { isMobile } = useAuth();
    const router = useRouter();

    const handleOnClick = () => {
        if (props.onSearchClick) {
            props.onSearchClick();
        }
        router.push("/search");
    };

    const widthClass = props.searchBarWidth ? `w-[${props.searchBarWidth}]` : "w-[400px]";

    if (isMobile) {
        if (props.searchBarWidth) {
            return (
                <div className={`font-inter-body-base flex-center bg-gray-100 rounded-lg px-4 py-2 ${props.searchBarWidth} h-[40px]`} onClick={handleOnClick}>
                    <GoSearch className="w-6 h-6" />
                    <input
                        className="ml-2 w-full bg-transparent focus:outline-none placeholder-gray-500"
                        placeholder={props?.placeHolder || "Tìm kiếm nội dung..."}
                    />
                </div>
            );
        }
        return (
            <div className={`font-inter-body-base flex-center rounded-lg w-[32px] h-[32px]`} onClick={handleOnClick}>
                <GoSearch className="w-6 h-6" />
            </div>
        );
    }

    return (
        <div className={`font-inter-body-base flex-center bg-gray-100 rounded-lg px-4 py-2 ${widthClass} h-[40px]`} onClick={handleOnClick}>
            <GoSearch className="w-6 h-6" />
            <input className="ml-2 w-full bg-transparent focus:outline-none placeholder-gray-500" placeholder={props?.placeHolder || "Tìm kiếm nội dung..."} />
        </div>
    );
}
