"use client";

import { useRouter } from "next/navigation";
import { resourceUsage } from "process";
function LinkHref({
    href,
    title,
    children,
    className,
    style,
}: {
    href: string;
    title?: string;
    children?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties | undefined;
}) {
    const router = useRouter();
    const handleClick = e => {
        e.preventDefault();
        if (!href) {
            return;
        }
        router.push(href);
    };
    return (
        <a style={style} className={className} onClick={handleClick}>
            {title}
            {children}
        </a>
    );
}

export default LinkHref;
