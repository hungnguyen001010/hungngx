"use client";

import { useAuth } from "@/providers/auth";
import React, { useState } from "react";
import { GoSearch } from "react-icons/go";
import { useRouter } from "next/navigation";

export interface SearchBarProps {
    placeHolder: string;
    searchBarWidth?: string;
    defaultValue?: string | null;
    onSearchClick?: (text: string) => void;
}

export function SearchBar(props: SearchBarProps) {
    const { isMobile } = useAuth();
    const router = useRouter();
    const [text, setText] = useState<string>(props.defaultValue || "");

    const handleOnClick = () => {
        if (!props.onSearchClick) {
            router.push("/search?text=" + encodeURIComponent(text));
        }
    };

    const handleOnClickOrSearch = () => {
        if (props.onSearchClick) {
            props.onSearchClick(text);
        } else {
            router.push("/search?text=" + encodeURIComponent(text));
        }
    };

    const handleOnSearch = () => {
        if (props.onSearchClick) {
            props.onSearchClick(text);
        }
    };

    const widthClass = props.searchBarWidth ? `w-[${props.searchBarWidth}]` : "w-[400px]";

    if (isMobile) {
        if (props.searchBarWidth) {
            return (
                <div className={`font-inter-body-base flex-center bg-gray-100 rounded-lg px-4 py-2 ${props.searchBarWidth} h-[40px]`}>
                    <GoSearch className="w-6 h-6 cp-hover" onClick={handleOnClickOrSearch} />
                    <input
                        value={text}
                        onChange={e => setText(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleOnSearch()}
                        className="ml-2 w-full bg-transparent focus:outline-none placeholder-gray-500"
                        placeholder={props?.placeHolder || "Tìm kiếm nội dung..."}
                    />
                </div>
            );
        }
        return (
            <div className={`font-inter-body-base flex-center rounded-lg w-[32px] h-[32px]`}>
                <GoSearch className="w-6 h-6" onClick={handleOnClickOrSearch} />
            </div>
        );
    }

    return (
        <div className={`font-inter-body-base flex-center bg-gray-100 rounded-lg px-4 py-2 ${widthClass} h-[40px]`}>
            <GoSearch className="w-6 h-6 cp-hover" onClick={handleOnClickOrSearch} />
            <input
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleOnSearch()}
                className="ml-2 w-full bg-transparent focus:outline-none placeholder-gray-500"
                placeholder={props?.placeHolder || "Tìm kiếm nội dung..."}
            />
        </div>
    );
}
