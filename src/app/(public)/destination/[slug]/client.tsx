"use client";

import React from "react";
import { ICategory } from "@/models/category";
import { IGroupCategory } from "@/models/destination";
import DestinationGallerySlide from "../Components/DestinationGallerySlide";

const ClientCommopment = ({ category, listGroupCategory }: { category: ICategory; listGroupCategory: IGroupCategory[] }) => {
    console.log("listGroupCategory", listGroupCategory);
    return (
        <div className="w-full flex-center">
            <div className="w-full max-w-[1192px] px-4">
                {listGroupCategory?.map((groupCategory, idx) => (
                    <DestinationGallerySlide
                        key={idx}
                        galleyDatas={groupCategory?.children?.map(e => {
                            return {
                                title: e.category?.label,
                                thumbnailUrl: e.thumbUrl || e.category?.thumbUrl,
                                targetThumbnail: e.category?.slug,
                                slug: e.category?.slug,
                            };
                        })}
                        galleryTitle={groupCategory.title}
                        columnInRow={groupCategory?.children?.length}
                    />
                ))}
            </div>
        </div>
    );
};

export default ClientCommopment;
