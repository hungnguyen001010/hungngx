"use client";
import React, { useState } from "react";

const awards = [
    {
        title: "Giải thưởng Sao Khuê",
        image: "/images/Thương hiệu quốc gia Việt Nam.png",
    },
    {
        title: "Giải thưởng Sao Vàng Đất Việt",
        image: "/images/Giải thưởng Sao Khuê.png",
    },
    {
        title: "TOP10 doanh nghiệp lớn nhất Việt Nam",
        image: "/images/Giải thưởng sao vàng đất Việt.png",
    },
    {
        title: "Doanh nghiệp tiêu biểu Châu Á",
        image: "/images/Top10.png",
    },
    {
        title: "Thương hiệu quốc gia",
        image: "/images/BrandFince.png",
    },
];

const AwardSection = () => {
    const [index, setIndex] = useState(0);
    const visibleItems = 3;
    const maxIndex = awards.length - visibleItems;

    const next = () => {
        if (index < maxIndex) setIndex(index + 1);
    };

    const prev = () => {
        if (index > 0) setIndex(index - 1);
    };

    return (
        <section className="max-w-7xl mx-auto px-4 my-16 relative h-[708px]">
            <h1 className="text-2xl font-semibold text-center mb-10">Giải thưởng & xếp hạng quốc tế</h1>

            <div className="relative">
                <div className="overflow-hidden h-[512px]">
                    <div
                        className="flex transition-transform duration-500"
                        style={{
                            transform: `translateX(-${index * (100 / visibleItems)}%)`,
                        }}
                    >
                        {awards.map((item, i) => (
                            <div key={i} className="w-1/3 px-4 flex-shrink-0">
                                <div className="w-full h-[512px] border rounded-xl bg-[#F8F8F8] flex flex-col items-center justify-center p-6">
                                    <img src={item.image} alt={item.title} className="h-[250px] object-contain mb-6" />
                                    <p className="text-center font-medium text-gray-800 text-base">{item.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    onClick={prev}
                    disabled={index === 0}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border bg-white
                    flex  justify-center shadow text-4xl text-gray-400 disabled:opacity-40"
                >
                    ‹
                </button>

                <button
                    onClick={next}
                    disabled={index === maxIndex}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border bg-white flex justify-center
                    shadow text-4xl text-gray-400 disabled:opacity-40"
                >
                    ›
                </button>
            </div>
        </section>
    );
};

export default AwardSection;
