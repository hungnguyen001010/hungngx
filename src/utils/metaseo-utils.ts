import { META_DATA } from "@/common/constant";
import { IMetaSEO } from "@/models/metaseo";
import { getS3URL } from "./url-utils";

export const getMetaSeo = (info?: { title?: string; description?: string; image?: string }, meta?: IMetaSEO) => {
    const title = meta?.title || info?.title || info?.description || meta?.description || META_DATA.title;
    const description = meta?.description || info?.description || title || META_DATA.description;
    const images = getS3URL(meta?.image || info?.image || META_DATA.icon);

    return {
        title: title,
        description: description,
        icons: {
            icon: META_DATA?.icon,
        },
        openGraph: {
            title: title,
            description: description,
            images: images,
        },
    };
};
