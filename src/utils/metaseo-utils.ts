import { META_DATA } from "@/common/constant";

export const getMetaSeo = (meta?: { title?: string, description?: string, image?: string }) => {
    return {
        title: meta?.title || META_DATA.title,
        description: meta?.description || META_DATA.description,
        icons: {
            icon: meta?.image || META_DATA?.icon,
        },
        openGraph: {
            title: meta?.title || META_DATA.title,
            description: meta?.description || META_DATA.description,
            images: meta?.image || META_DATA?.icon,
        },
    }
};