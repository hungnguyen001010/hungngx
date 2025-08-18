"use client";

import { EnvelopeIcon, MapIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/24/outline";
import FacebookIcon from "../../../components/Icons/FacebookIcon";
import ZaloIcon from "../../../components/Icons/ZaloIcon";
import InstagramIcon from "../../../components/Icons/InstagramIcon";
import TiktokIcon from "../../../components/Icons/TiktokIcon";
import YoutubeIcon from "../../../components/Icons/YoutubeIcon";
import { useAuth } from "@/providers/auth";
import { IMenu } from "@/app/interfaces/types";
import { subListTwo } from "@/utils/common-utils";
import { usePathname, useRouter } from "next/navigation";
import { MAP_WEB_DOMAIN } from "@/common/constant";
import { useSettings } from "@/providers/setting";
import { useEffect, useState } from "react";

const Footer = () => {
    const { isMobile, useOpen, t, gotoHome, getLink, getStatic } = useAuth();
    const { footer } = useSettings();
    const footerList = subListTwo(footer);
    const items = [
        {
            src: "/assets/images/authors/techcity.png",
            alt: "Techcity",
            link: "https://techcity.cloud/",
        },
        {
            src: "/assets/images/authors/vietnamnet.png",
            alt: "VietNam Net",
            link: "https://vietnamnet.vn",
        },
        {
            src: "/assets/images/authors/vietbao.png",
            alt: "Việt bảo",
            link: "https://viet-bao.de",
        },
        {
            src: "/assets/images/authors/vietnamplus.png",
            alt: "Việt Nam +",
            link: "https://vietnamplus.vn",
        },
    ];

    const router = useRouter();

    const customUrl = (url: string, open: boolean) => {
        useOpen(MAP_WEB_DOMAIN.VIETNAM, url, open ? "_blank" : "_self");
    };

    const handleClick = (itemCurrent: IMenu) => {
        if (itemCurrent && itemCurrent.linkUrl) {
            customUrl(itemCurrent.linkUrl, itemCurrent.openNewTab);
        }
    };

    const [isMounted, setIsMounted] = useState(false);
    const [isHappy, setIsHappy] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        setIsHappy(window.location.origin === MAP_WEB_DOMAIN.HAPPY.domain);
    }, []);

    return (
        <footer className={`bg-white w-full text-sm ${!isMobile ? "flex-center pl-[80px]" : ""}`}>
            <div className="container mx-auto">
                <div className="marquee mt-8 mb-8">
                    <div className="marquee-content">
                        {items
                            .concat(items)
                            .concat(items)
                            .concat(items)
                            .map((item, idx) => {
                                return (
                                    <img
                                        loading="lazy"
                                        height={72}
                                        className="h-18 max-w-[200px] min-w-32 w-auto"
                                        key={idx}
                                        src={getStatic(item.src)}
                                        alt={item.alt}
                                        onClick={() => window.open(item.link, "_blank")}
                                    />
                                );
                            })}
                    </div>
                </div>

                {/* Main Footer Content */}
                <div className="border-t border-gray-300">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-y-6 md:gap-10 border-b border-gray-300 py-8 mx-4">
                        {/* Left Section */}
                        <div className="">
                            <img src={getStatic("/assets/images/full-logo.png")} alt="vietnam-icon" className="h-16 mb-4 cp-hover" onClick={() => gotoHome()} />
                            <div className="flex flex-col gap-2">
                                <div className="md:finter-cuc-lm finter-cuc-sm">
                                    <p className="mb-0">
                                        <a className="text-black" href={getLink(MAP_WEB_DOMAIN.FOREIGN, "/", "_blank")} target="_blank">
                                            {t("thaonk.dep_foreign_inf")}
                                        </a>
                                    </p>
                                    <p className="mb-0">{t("thaonk.MIC")}</p>
                                </div>
                                <div className="font-inter-body-2-trong">
                                    <p className="font-semibold" style={{ marginBottom: "2px" }}>
                                        {t("thaonk.res_content")}
                                    </p>
                                    <p className="font-inter-body-2b text-[#808080] mb-0">{t("thaonk.name_res_content")}</p>
                                </div>
                                <div className="">
                                    <p className="finter-cuc-lm mb-0">{t("thaonk.head_office")}</p>
                                    <div className="text-sm mt-2 flex">
                                        <MapPinIcon className="h-6 w-6 mr-2" />
                                        <span className="font-inter-body-2b text-[#808080]">{t("thaonk.bus_addr")}</span>
                                    </div>
                                    <div className="text-sm mt-2 flex items-center">
                                        <PhoneIcon className="h-4 w-4 mr-2" />
                                        <span className="font-inter-body-2b text-[#808080] flex flex-wrap max-w-[320px]">
                                            <span>(024) 3824 5630 -&nbsp;</span>
                                            <span>Fax: (024) 38250546</span>
                                        </span>
                                    </div>
                                    <div className="text-sm mt-2 flex items-center">
                                        <EnvelopeIcon className="h-4 w-4 mr-2" />
                                        <span className="font-inter-body-2b text-[#808080]">info@vietnam.vn</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Sections */}
                        <div
                            className="border-gray-300 md:pl-10 col-span-2 grid grid-cols-2 gap-4"
                            style={
                                isMobile
                                    ? {
                                          borderBottomWidth: "1px !important",
                                          borderTopWidth: "1px !important",
                                          paddingTop: "16px",
                                          paddingBottom: "5px",
                                      }
                                    : {
                                          borderLeftWidth: "1px !important",
                                      }
                            }
                        >
                            {footerList?.map((footerChilds, idx) => {
                                return (
                                    <ul key={idx} className="flex flex-col gap-[9px]">
                                        {footerChilds?.map((item, id) => (
                                            <li key={id}>
                                                <a
                                                    key={id}
                                                    // href={item.linkUrl}
                                                    onClick={e => {
                                                        e.preventDefault();
                                                        handleClick(item);
                                                    }}
                                                    className="text-[#808080] text-sm hover:text-blue-600"
                                                >
                                                    {item.label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                );
                            })}
                        </div>

                        {/* Support Section */}
                        <div>
                            <h4 className="text-sm font-semibold mb-2">{t("thaonk.support")}</h4>
                            <ul className="flex flex-col gap-[9px]">
                                <li>
                                    <a href="tel:+842438245630" target="_blank" className="text-[#808080] text-sm hover:text-blue-600">
                                        {t("thaonk.help_center")}
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/contact-us")}
                                        target="_blank"
                                        className="text-[#808080] text-sm hover:text-blue-600"
                                    >
                                        {t("thaonk.send_fb")}
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div
                        className={`flex justify-between items-center my-4 ml-6 gap-4 ${
                            isMobile ? "flex flex-col justify-center items-center w-[85%] mx-auto" : ""
                        }`}
                    >
                        <span className={`text-sm text-gray-900 ${isMobile ? "text-center" : ""}`}>
                            {isMounted && (isHappy ? t("tund.happy_license") : t("thaonk.bus_license"))}
                        </span>
                        <div className={`flex ${isMobile ? "flex-col space-y-4" : "space-x-4"}`}>
                            <span className="finter-tech text-gray-400">
                                {t("share.follow")}{" "}
                                <span className="font-bold font-inter-body-2-trong text-blue-900 cp-hover mr-1" onClick={() => gotoHome()}>
                                    Vietnam.vn
                                </span>
                                {t("thaonk.on")}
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
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
