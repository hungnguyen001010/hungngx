"use client";

import { Button } from "@/components/ui/button";
import { getLoginURL, getS3URL } from "@/utils/url-utils";
import { useRouter } from "next/navigation";

export default function ButtonLogin() {
    const router = useRouter();
    return (
        <Button
            className="bg-[#1A2672]"
            onClick={() => {
                window.open(getLoginURL(), "_self");
            }}
        >
            Đăng nhập
        </Button>
    );
}
