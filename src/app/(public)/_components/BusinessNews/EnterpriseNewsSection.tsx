import React from "react";

export const enterpriseNews = [
    {
        title: "Mùa kiều hối Agribank 2025",
        description: "Agribank triển khai chương trình Mùa kiều hối Agribank 2025",
        image: "/images/Mùa kiều hối.png",
        link: "#",
    },
    {
        title: "Agribank thúc đẩy tín dụng xanh",
        description: "Agribank dành 10.000 tỷ đồng triển khai chương trình ưu đãi “Tín dụng xanh” đối với khách hàng cá nhân",
        image: "/images/Dành cho khách hàng cá nhân.png",
        link: "#",
        time: "15/01/2026",
    },
    {
        title: "Ưu đãi vay phục vụ nhu cầu đời sống",
        description: "Ưu đãi khách hàng vay vốn phục vụ nhu cầu đời sống với lãi suất cho vay chỉ từ 4,5%/năm",
        image: "/images/Vay phục vụ.png",
        link: "#",
        time: "15/01/2026",
    },
    {
        title: "Gói trọn xuân sang - Gửi trọn Lộc Việt",
        description: "Agribank triển khai chương trình khuyến mại “Gói trọn xuân sang, gửi trao Lộc Việt”",
        image: "/images/Gói trọn xuân sang.png",
        link: "#",
        time: "15/01/2026",
    },
];

const EnterpriseNewsSection = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 my-12">
            <h2 className="mt-5 text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">Tin tức về doanh nghiệp</h2>

            <div className="mb-10">
                <div className="w-[1192px] h-[670px] max-w-full overflow-hidden">
                    <img src={enterpriseNews[0].image} alt={enterpriseNews[0].title} className="w-full h-full object-cover" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {enterpriseNews.slice(1).map((news, index) => (
                    <div key={index} className="bg-white overflow-hidden">
                        <img src={news.image} alt={news.title} className="w-full h-[200px] object-cover" />

                        <div className="p-4">
                            <a
                                href={news.link}
                                className="text-base font-inter line-clamp-2 font-semibold
                                           hover:text-[#AF0B35] transition-colors duration-200 text-black"
                            >
                                {news.description}
                            </a>
                            <div className="flex items-center gap-2 mt-2 text-sm">
                                <img src="/images/Logo_Vietnam+" alt="  Việt Nam" className="h-4 w-auto object-contain font-inter-body-2" />
                                <span className="text-gray-400">{news.time || "2 giờ trước"}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default EnterpriseNewsSection;
