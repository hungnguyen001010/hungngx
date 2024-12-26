"use client";

import { useRouter } from "next/navigation";
function LinkHref({ href, title, children }: { href: string; title?: string; children?: React.ReactNode }) {
    const router = useRouter();
    const handleClick = e => {
        e.preventDefault();
        router.push(href);
    };
    return (
        <a onClick={handleClick}>
            {title}
            {children}
        </a>
    );
}

export default LinkHref;
