"use client";

interface Props {
    description: string;
}
export default function Introduce({ description }: Props) {
    function HandleClick() {
        window.open("https://www.agribank.com.vn/vn/ve-agribank/gioi-thieu-agribank", "_blank", "noreferrer");
    }
    return (
        <div className="bg-white rounded-2xl px-16 py-14 ">
            <div className="grid grid-cols-2 gap-16 items-center">
                <div className="h-[260px] w-full overflow-hidden rounded-2xl">
                    <img src="/images/funding/agribank-banner.png" alt="Agribank ESG" className="w-[576px] h-[297px] object-cover" />
                </div>

                <div>
                    <h2 className="text-2xl font-Merriweather text-gray-900 mb-4 ">Giới thiệu chung về Agribank</h2>

                    <p className="text-[16px] leading-[1.5] font-Inter text-gray-600 mb-6">{description}</p>

                    <button
                        className="px-4 py-2 text-sm border border-red-500 text-red-500 rounded-md hover:bg-[#ae1c3f] hover:text-white transition"
                        onClick={HandleClick}
                    >
                        Tìm hiểu thêm
                    </button>
                </div>
            </div>
        </div>
    );
}
