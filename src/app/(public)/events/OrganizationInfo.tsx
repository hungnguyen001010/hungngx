"use client";
import React from "react";
import { useAuth } from "@/providers/auth";
import { IAuthor } from "@/models/author";
import UserIcon from "@/components/Icons/UserIcon";
import OrganizationAccount from "@/components/AvatarAccount/OrganizationAccount";

export default function OrganizationInfo({ author, followerCount }: { author: IAuthor; followerCount: number }) {
    const { t } = useAuth();

    return (
        <div className="flex-center gap-2 w-full max-w-[600px]">
            <OrganizationAccount author={author} className="gap-2 text-gray-300" />
            <span className="text-[#D9D9D9]">•</span>
            <div className="font-inter-body-2 font text-[#D1D5DB] flex-items-center gap-1">
                <UserIcon className="w-4 h-4 min-w-4 min-h-4 text-gray-300" />
                <span className="lowercase">
                    {followerCount} {t("layout.event.follower")}
                </span>
            </div>
        </div>
    );
}
