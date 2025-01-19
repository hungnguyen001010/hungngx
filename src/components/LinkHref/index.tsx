"use client";

import { useAuth } from "@/providers/auth";
import { WebDomainType } from "@/providers/types";
import { useRouter } from "next/navigation";
import { resourceUsage } from "process";
function LinkHref({
    href,
    title,
    children,
    className,
    style,
    type = undefined,
    target = "_router",
}: {
    href: string;
    title?: string;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties | undefined;
    type?: WebDomainType | undefined;
    target?: "_self" | "_blank" | "_router";
}) {
    const router = useRouter();
    const { useOpen, getLink } = useAuth();

    const handleClick = e => {
        e.preventDefault();
        if (!href) {
            return;
        }
        if (!type) {
            router.push(href);
        } else {
            useOpen(type, href, target);
        }
    };
    return (
        <a style={style} href={type ? getLink(type, href) : href} className={className} onClick={handleClick} target={target == "_blank" ? "_blank" : "_self"}>
            {title}
            {children}
        </a>
    );
}

export default LinkHref;
