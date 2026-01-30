"use client";
import Image from "next/image";

interface IconItem {
    title: string;
    desc: string;
    icon: string;
    src: string;
}

export default function Intro() {
    function HandleClick() {
        window.open("https://www.agribank.com.vn/vn/ve-agribank/gioi-thieu-agribank", "_blank", "noreferrer");
    }
    const myArray: IconItem[] = [
        {
            title: "Vay vốn Agribank",
            desc: "Các sản phẩm tín dụng đa dạng, lãi suất linh động theo nhu cầu",
            icon: "/images/LoanIcon.png",
            src: "https://www.agribank.com.vn/en/ca-nhan/san-pham/the",
        },
        {
            title: "Ngân hàng số",
            desc: "Sử dụng các ứng dụng ngân hàng số để cuộc sống dễ dàng",
            icon: "/images/DigitalBankIcon.png",
            src: "https://www.agribank.com.vn/en/ca-nhan/san-pham/the",
        },
        {
            title: "Bảo hiểm Agribank",
            desc: "Sẵn sàng đồng hành và bảo vệ toàn diện cho bạn và gia đình",
            icon: "/images/InsuranceIcon.png",
            src: "https://www.agribank.com.vn/en/ca-nhan/san-pham/the",
        },
        {
            title: "Thẻ Agribank",
            desc: "Giao dịch tiện lợi với hơn 14.000 điểm chấp nhận thẻ trên toàn quốc",
            icon: "/images/CardIcon.png",
            src: "https://www.agribank.com.vn/en/ca-nhan/san-pham/the",
        },
    ];
    return (
        <div className="bg-white rounded-2xl px-16 py-19 pb-12 ">
            <div className="grid grid-cols-4 mt-16">
                {myArray.map((item, index) => (
                    <div key={index} className={`text-center px-8 ${index !== 3 ? "border-r border-red-100" : ""}`}>
                        <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-red-50">
                            <div className="relative w-10 h-10">
                                <Image src={item.icon} alt={item.title} fill className="object-contain" />
                            </div>
                        </div>

                        <h3 className="font-Merriwheather text-xl leading-[29px] text-gray-900 mb-2">{item.title}</h3>

                        <p className="font-Inter leading-[150%] text-base text-gray-600 mb-3">{item.desc}</p>

                        <button
                            className="px-6 py-2 text-sm border border-red-500 text-red-500 rounded-lg hover:bg-[#ae1c3f] hover:text-white transition"
                            onClick={HandleClick}
                        >
                            Tìm hiểu thêm
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
