"use client";

import { EnvelopeIcon, MapIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import FacebookIcon from "../../../components/Icons/FacebookIcon";
import ZaloIcon from "../../../components/Icons/ZaloIcon";
import InstagramIcon from "../../../components/Icons/InstagramIcon";
import TiktokIcon from "../../../components/Icons/TiktokIcon";
import YoutubeIcon from "../../../components/Icons/YoutubeIcon";
import VietNamIcon from "../../../components/Icons/VietNamIcon";

import vietnamnet from "@/assests/images/authors/vietnamnet.png";
import techity from "@/assests/images/authors/techity.png";
import toquoc from "@/assests/images/authors/toquoc.png";
import tuoitre from "@/assests/images/authors/tuoitre.png";
import vietbao from "@/assests/images/authors/vietbao.png";
import { useAuth } from "@/providers/auth";

const Footer = () => {
    const { isMobile } = useAuth();

    const items = [
        {
            src: vietnamnet,
            alt: "VietNam Net",
        },
        {
            src: techity,
            alt: "Tecity",
        },
        {
            src: toquoc,
            alt: "Tổ Quốc",
        },
        {
            src: tuoitre,
            alt: "Tuổi trẻ",
        },
        {
            src: vietbao,
            alt: "Việt bảo",
        },
        {
            src: techity,
            alt: "Tecity",
        },
        {
            src: vietnamnet,
            alt: "VietNam Net",
        },
        {
            src: tuoitre,
            alt: "Tuổi trẻ",
        },
    ];
    return (
        <footer className="bg-white w-full text-sm">
            <div className="container mx-auto">
                <div className="marquee mt-8 mb-8">
                    <div className="marquee-content">
                        {items.concat(items).map((item, idx) => {
                            return <Image className="h-16 min-w-32 w-auto" key={idx} src={item.src} alt={item.alt} />;
                        })}
                    </div>
                </div>

                {/* Main Footer Content */}
                <div className="border-t border-gray-300">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-gray-300 py-8 ml-6">
                        {/* Left Section */}
                        <div className="md:border-r md:border-gray-300">
                            <VietNamIcon className="h-16 mb-4" />
                            <div className="flex flex-col gap-2">
                                <div className="text-sm font-semibold">
                                    <p>CỤC THÔNG TIN ĐỐI NGOẠI</p>
                                    <p>BỘ THÔNG TIN VÀ TRUYỀN THÔNG</p>
                                </div>
                                <div className="text-sm">
                                    <p className="font-semibold">Chịu trách nhiệm nội dung:</p>
                                    <p className="finter-body-2 text-[#808080]">Cục trưởng Phạm Anh Tuấn</p>
                                </div>
                                <div className="text-sm">
                                    <p className="font-semibold">Trụ sở:</p>
                                    <div className="text-sm mt-2 flex">
                                        <MapPinIcon className="h-6 w-6 mr-2" />
                                        <span className="finter-body-2 text-[#808080]">
                                            Tầng 9, Tòa nhà Cục Tần số vô tuyến điện, số 115 Trần Duy Hưng, Cầu Giấy, Hà Nội
                                        </span>
                                    </div>
                                    <div className="text-sm mt-2 flex items-center">
                                        <PhoneIcon className="h-4 w-4 mr-2" />
                                        <span className="finter-body-2 text-[#808080]">(024) 3824 5630 - Fax: (024) 38250546</span>
                                    </div>
                                    <div className="text-sm mt-2 flex items-center">
                                        <EnvelopeIcon className="h-4 w-4 mr-2" />
                                        <span className="finter-body-2 text-[#808080]">info@vietnam.vn</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Sections */}
                        <div className="col-span-2 grid grid-cols-2 gap-4">
                            <ul>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Events
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Political Activities
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        News
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Destination
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Happy Vietnam
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Enterprise
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Figure
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Multimedia
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Data
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Authority of external information
                                    </a>
                                </li>
                            </ul>
                            <ul>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Politics
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Economics
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Culture – Society
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Travel
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Science – Technology
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Sports
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        World
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Video
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Human Rights
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Border and territory
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Support Section */}
                        <div>
                            <h4 className="text-sm font-semibold mb-2">Hỗ trợ</h4>
                            <ul>
                                <li>
                                    <a href="http://chat.vietnam.vn/chat" className="text-[#808080] text-sm hover:text-blue-600">
                                        Trung tâm trợ giúp
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-[#808080] text-sm hover:text-blue-600">
                                        Gửi ý kiến phản hồi
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className={`flex justify-between items-center mt-8 ${isMobile ? "flex flex-col justify-center items-center w-[85%] mx-auto" : ""}`}>
                        <p className={`text-sm ${isMobile ? "text-center" : ""}`}>Giấy phép số 16/GP-TTĐT do Cục PTTH&TTĐT cấp ngày 21/03/2023</p>
                        <div className={`flex ${isMobile ? "flex-col space-y-4" : "space-x-4"}`}>
                            <span>
                                Theo dõi <span className="font-bold">Vietnam.vn</span> trên
                            </span>
                            <span className={`flex flex-row gap-3 ${isMobile ? "flex-row" : ""}`}>
                                <a href="https://www.facebook.com/congthongtinvietnam" target="_blank" rel="noopener noreferrer">
                                    <FacebookIcon />
                                </a>
                                <a href="https://zalo.me/3420943243086424317" target="_blank" rel="noopener noreferrer">
                                    <ZaloIcon />
                                </a>
                                <a href="https://www.instagram.com/vietnam.vn_official?igsh=MTA5cXl5dnl6cDFjMg%3D%3D" target="_blank" rel="noopener noreferrer">
                                    <InstagramIcon />
                                </a>
                                <a href="https://www.tiktok.com/@vietnam.vn_official?_t=8mJJOgXUyNm&_r=1" target="_blank" rel="noopener noreferrer">
                                    <TiktokIcon />
                                </a>
                                <a href="https://www.youtube.com/@ttdnhappyvietnam" target="_blank" rel="noopener noreferrer">
                                    <YoutubeIcon />
                                </a>
                            </span>
                            <a href="#" className="text-blue-600">
                                <i className="fab fa-zalo"></i>
                            </a>
                            <a href="#" className="text-blue-600">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#" className="text-blue-600">
                                <i className="fab fa-tiktok"></i>
                            </a>
                            <a href="#" className="text-blue-600">
                                <i className="fab fa-youtube"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
