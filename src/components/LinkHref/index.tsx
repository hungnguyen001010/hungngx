
'use client';

import { useRouter } from 'next/navigation'
function LinkHref({ href, title }: { href: string, title: string }) {
    const router = useRouter()
    const handleClick = (e) => {
        e.preventDefault()
        router.push(href)
    }
    return (
        <a onClick={handleClick}>{title}</a>
    )
}

export default LinkHref;