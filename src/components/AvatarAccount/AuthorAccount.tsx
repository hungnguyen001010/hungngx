"use client";
import React from "react";
import { useAuth } from "@/providers/auth";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { IAuthor } from "@/models/author";
import { getS3URL } from "@/utils/url-utils";
import { cn } from "@/lib/utils";

export default function AuthorAccount({ author, className }: { author: IAuthor; className?: string }) {
    const { getLink } = useAuth();

    return (
        <a href={getLink(MAP_WEB_DOMAIN.AUTHOR, author?.slug)} title={author?.displayName} className={cn("flex-items-center gap-2 v-link", className)}>
            <picture>
                <source srcSet={getS3URL(author?.avatarUrl, "24x24")} />
                <img
                    loading="lazy"
                    src={getS3URL(author?.avatarUrl, "24x24")}
                    alt={author?.slug || "author"}
                    className="min-w-6 min-h-6 w-6 h-6 rounded-full"
                    aria-hidden="true"
                    style={{
                        border: "0.96px solid #D1D5DB",
                    }}
                />
            </picture>
            <span className="font-inter-body-2">{author?.displayName}</span>
        </a>
    );
}
