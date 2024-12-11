'use client'

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation'

export default function ButtonLogin() {
    const router = useRouter()
    return (
        <Button className='bg-[#1A2672]' onClick={() => router.push('/login')}>Đăng nhập</Button>
    );
}
