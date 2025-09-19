"use client";

import { useAuth } from "@/providers/auth";

export const ImageRule = () => {
    const { getStatic } = useAuth();

    return (
        <section>
            <img src={getStatic("/images/ruletayninh.jpg")} alt="Happy" className="w-full absolute h-[200px] object-cover" />
        </section>
    );
};
