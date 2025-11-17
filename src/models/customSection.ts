export type SectionType = "tag" | "category" | "page";
export type BannerType = "image" | "video";

export type ItemPost = {
    id: string;
    label: string;
    slug: string;
    type: SectionType;
    target?: "_self" | "_blank";
    typeSection: "post";
    tick: number;
    child: number;
};

export type ItemBanner = {
    src: string;
    label?: string;
    type: BannerType;
    slug?: string;
    target?: "_self" | "_blank";
    width?: number;
    height?: number;
    only?: "all" | "mobile" | "desktop";
    typeSection: "banner";
};

export type CustomItem = ItemPost | ItemBanner;

export type TemplateCustom = {
    home: CustomItem[];
    topics: CustomItem[];
};
