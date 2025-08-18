"use client";

import { ICategory } from "@/models/category";
import { useAuth } from "@/providers/auth";
import Image from "next/image";

interface Props {
    category: ICategory;
    imgDesk?: string;
    imgMb?: string;
}

export const BannerTop = ({ category, imgDesk, imgMb }: Props) => {
    const { getStatic, isMobile, lang } = useAuth();
    const renderTitle = (label: string, lang: string) => {
        if (lang === "vi") {
            const parts = label.match(/(Kỷ niệm 80 năm)(.*Cách mạng Tháng 8)(.*Quốc khánh 2\/9)/)?.slice(1);
            if (parts) {
                return parts.map((line, i) => <div key={i}>{line.trim()}</div>);
            }
        }
        return label;
    };

    if (isMobile)
        return (
            <div className="w-full">
                <div className="relative min-h-hero max-h-hero d-flex">
                    <Image src={getStatic(imgMb)} alt={category?.slug} fill style={{ objectFit: "cover" }} priority />
                </div>
                <div className="text-center px-4 py-6">
                    <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">
                        {category?.label && renderTitle(category.label, lang)}
                    </h1>
                    <h2 className="text-center font-merr-body-1 cinfo px-4 md:px-20 lg:px-60 pb-10 md:pb-14">{category?.description}</h2>
                </div>
            </div>
        );

    return (
        <div className="w-full">
            <section className="relative">
                <div className="min-h-hero w-full max-h-hero d-flex" style={{ minHeight: 900 }}>
                    <Image src={getStatic(imgDesk)} alt={category?.slug} fill style={{ objectFit: "cover" }} priority />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-start mt-6 px-4 lg:pl-72 lg:pr-20">
                    <h1 className="mt-5 text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
                    <h2 className="mt-3 font-merr-body-1 cinfo max-w-4xl">{category?.description}</h2>
                </div>
            </section>
        </div>
    );
};

export const BannerBottom = ({ img }: { img: string }) => {
    const { getStatic, isMobile } = useAuth();
    const height = isMobile ? 100 : 280;

    return (
        <div className="w-full ">
            <div className="relative w-full" style={{ height }}>
                <Image src={getStatic(img)} alt="" fill priority={false} className="object-contain" />
            </div>
        </div>
    );
};
