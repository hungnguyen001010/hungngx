"use client";

import { LANG_COOKIE_NAME, MAP_WEB_DOMAIN } from "@/common/constant";
import EnglishFlagIcon from "@/components/Icons/EnglishFlagIcon";
import VietNameseFlagIcon from "@/components/Icons/VietNameseFlagIcon";
import { useAuth } from "@/providers/auth";
import { DownOutlined, UpOutlined, CloseOutlined } from "@ant-design/icons";
import { BookOpenIcon, NewspaperIcon, PencilSquareIcon, QuestionMarkCircleIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import HomeIcon from "@heroicons/react/24/outline/HomeIcon";
import { Affix, Col } from "antd";
import { usePathname } from "next/navigation";
import Cookies from "js-cookie";
import { useState } from "react";
import RussianFlagIcon from "@/components/Icons/RussianFlagIcon";
import ArabicFlagIcon from "@/components/Icons/ArabicFlagIcon";
import SpanishFlagIcon from "@/components/Icons/SpanishFlagIcon";
import ThaiFlagIcon from "@/components/Icons/ThaiFlagIcon";
import CambodianFlagIcon from "@/components/Icons/CambodianFlagIcon";
import KoreanFlagIcon from "@/components/Icons/KoreanFlagIcon";
import JapaneseFlagIcon from "@/components/Icons/JapaneseFlagIcon";
import GermanFlagIcon from "@/components/Icons/GermanFlagIcon";
import FrenchFlagIcon from "@/components/Icons/FrenchFlagIcon";
import React from "react";
import { IMenuSidebar } from "@/models/types";

type LanguageOption = {
    icon: JSX.Element;
    text: string;
    value: string;
};

const ItemChild = () => {
    return (
        <svg className="min-w-1 min-h-1" width={4} height={4} viewBox="0 0 4 4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx={2} cy={2} r="1.5" stroke="currentColor" />
        </svg>
    );
};

const WebsiteSidebarItem = ({ isHovered, item }: { isHovered: boolean; item: IMenuSidebar }) => {
    const { isMobile, lang, setLang, useOpen, getLink, t } = useAuth();
    const [isNews, setIsNews] = useState<boolean>(item?.active);
    const pathname = usePathname();

    const isHappyVietnam = pathname?.includes("/happy");

    return (
        <div className="flex-items-center w-full flex-col hover:text-blue-900">
            <div className={`w-full justify-between items-center py-2 ${isHovered ? "flex" : "hidden"} `}>
                <h3 className={`mb-0 ${item?.active ? "text-blue-900" : "text-[#1E1E1E]"}`}>
                    <a
                        className={`finter-news ${item?.active ? "v-link-title-active" : "v-link-title-new"}`}
                        href={getLink(item.domain || MAP_WEB_DOMAIN.CATEGORY, item.value, "_blank")}
                        target={item.target || "_self"}
                    >
                        {item.name}
                    </a>
                </h3>

                {!isHappyVietnam &&
                    item?.children &&
                    item.children.length > 0 &&
                    (isNews ? (
                        <UpOutlined style={{ color: "#666666" }} onClick={() => setIsNews(false)} />
                    ) : (
                        <DownOutlined style={{ color: "#666666" }} onClick={() => setIsNews(true)} />
                    ))}
            </div>
            <div className={`flex flex-col justify-center w-[212px] finter-news text-[#1E1E1E] ${(isHappyVietnam || isNews) && isHovered ? "flex" : "hidden"}`}>
                {item?.children?.map((e, idx) => {
                    return (
                        <div key={idx} className="cp-hover flex-items-center gap-2 py-2 px-4 odd:bg-[#F5F5F5] even:bg-white">
                            <ItemChild />
                            <h3 className={`mb-0 ${e?.active ? "text-blue-900" : "text-[#1E1E1E]"}`}>
                                <a
                                    className={`finter-news ${e?.active ? "v-link-title-active" : "v-link-title-new"}`}
                                    key={idx}
                                    href={getLink(e.domain || MAP_WEB_DOMAIN.CATEGORY, e.value, "_blank")}
                                    target={e.target || "_self"}
                                >
                                    {e.name}
                                </a>
                            </h3>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const WebsiteSidebar = ({ isOpen, onClose, vLang, menu }: { isOpen?: boolean; onClose?: () => void; vLang?: string; menu?: IMenuSidebar }) => {
    const { isMobile, lang, setLang, useOpen, getLink, t } = useAuth();
    const [isHovered, setIsHovered] = useState<boolean>(false);
    const [isNews, setIsNews] = useState<boolean>(true);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const LANGE_OPTIONS = [
        {
            icon: <VietNameseFlagIcon />,
            text: "Tiếng Việt",
            value: "vi",
        },
        {
            icon: <EnglishFlagIcon />,
            text: "English",
            value: "en",
        },
        {
            icon: <FrenchFlagIcon />,
            text: "Français",
            value: "fr",
        },
        {
            icon: <GermanFlagIcon />,
            text: "Deutsch",
            value: "de",
        },
        {
            icon: <JapaneseFlagIcon />,
            text: "日本語",
            value: "ja",
        },
        {
            icon: <KoreanFlagIcon />,
            text: "한국어",
            value: "ko",
        },
        {
            icon: <RussianFlagIcon />,
            text: "Русский",
            value: "ru",
        },
        {
            icon: <ArabicFlagIcon />,
            text: "العربية",
            value: "ar",
        },
        {
            icon: <SpanishFlagIcon />,
            text: "Español",
            value: "es",
        },
        {
            icon: <ThaiFlagIcon />,
            text: "ไทย",
            value: "th",
        },
        {
            icon: <CambodianFlagIcon />,
            text: "ភាសាខ្មែរ",
            value: "km",
        },
    ];

    const [selectedOption, setSelectedOption] = useState<LanguageOption>(LANGE_OPTIONS.find(e => e.value == vLang || lang) || LANGE_OPTIONS[0]);
    const pathname = usePathname();

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleOptionClick = (value: LanguageOption) => {
        let curPath = pathname;
        if (!pathname.startsWith("/")) {
            curPath = "/" + pathname;
        }
        if (curPath == "/" + lang) {
            curPath = curPath + "/";
        }
        setSelectedOption(value);
        setDropdownOpen(false);
        Cookies.set(LANG_COOKIE_NAME, value?.value);
        setLang(value?.value);

        if (lang == value?.value) {
            return;
        }

        if (value?.value != "vi") {
            if (lang != "vi") {
                if (pathname == "/" || pathname == "/" + lang) {
                    window.open(pathname.replaceAll("/" + lang, "/" + value?.value), "_self");
                } else {
                    window.open(pathname.replaceAll("/" + lang + "/", "/" + value?.value + "/"), "_self");
                }
            } else {
                window.open("/" + value?.value + curPath, "_self");
            }
        } else {
            window.open(curPath.replaceAll("/" + lang + "/", "/"), "_self");
        }
    };

    if (isMobile && !isOpen) {
        return <React.Fragment />;
    }

    return (
        <Affix offsetTop={54} style={{ fontSize: "14px" }}>
            <aside
                className="bg-white h-full flex"
                style={{
                    zIndex: 2,
                }}
            >
                <div className="h-[100vh] w-20"></div>
                <div
                    className={`shadow-lg border absolute overflow-x-hidden overflow-y-auto bg-white flex justify-between flex-col py-6 transition-all duration-300 ${
                        isHovered ? "w-73" : "w-20"
                    } `}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        height: "calc(100vh - 54px)",
                        zIndex: 2,
                    }}
                >
                    <div className="first-group-icon px-6 space-y-6 finter-left">
                        {/* {isMobile && (
                            <React.Fragment>
                                <a
                                    href=""
                                    className={`flex-items-center gap-2 ${isHovered ? "w-[244px]" : ""}`}
                                    onClick={e => {
                                        e.preventDefault();
                                        onClose();
                                    }}
                                >
                                    <CloseOutlined
                                        className="flex-center h-6 w-6 text-[#0B0C0D] hover:text-blue-900"
                                        size={24}
                                        width={"24px"}
                                        height={"24px"}
                                    />
                                </a>

                                <div className="relative flex-grow-1 min-w-14">
                                    <button
                                        onClick={toggleDropdown}
                                        className="px-4 py-2 rounded bg-white hover:bg-gray-200 flex items-center gap-2 w-[180px] h-10 justify-between"
                                    >
                                        <span className="flex-center gap-2">
                                            {selectedOption.icon}
                                            {selectedOption.text}
                                        </span>
                                        <ChevronDownIcon className="h-5 w-5 ml-2" />
                                    </button>
                                    {dropdownOpen && (
                                        <div
                                            className="absolute right-0 w-[180px] bg-white border rounded shadow-lg"
                                            style={{
                                                height: (LANGE_OPTIONS?.length - 1) * 41 + "px",
                                                zIndex: 2,
                                            }}
                                        >
                                            {LANGE_OPTIONS.filter(e => e.value != selectedOption.value).map((option, index) => (
                                                <a
                                                    key={index}
                                                    href="#"
                                                    className="px-4 py-2 text-gray-800 hover:bg-gray-100 flex items-center"
                                                    onClick={() => handleOptionClick(option)}
                                                >
                                                    <span className="mr-4">{option.icon}</span>
                                                    {option.text}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </React.Fragment>
                        )} */}
                        <a
                            href={getLink(MAP_WEB_DOMAIN.VIETNAM, "")}
                            className={`flex-items-center gap-2 text-[#0B0C0D] hover:text-blue-900 ${isHovered ? "w-[244px]" : ""}`}
                            aria-label={t("new.home")}
                        >
                            <HomeIcon className="h-6 w-6" />
                            <span className={`${isHovered ? "block" : "hidden"}`}>{t("new.home")}</span>
                        </a>
                        <a
                            href={getLink(MAP_WEB_DOMAIN.VIETNAM, "data")}
                            className={`flex-items-center gap-2 text-[#0B0C0D] hover:text-blue-900 ${isHovered ? "w-[244px]" : ""}`}
                            aria-label={t("tund.data")}
                        >
                            <BookOpenIcon className="h-6 w-6" />
                            <span className={`${isHovered ? "block" : "hidden"}`}>{t("tund.data")}</span>
                        </a>
                        <div
                            className={`cp-hover text-[#0B0C0D] hover:text-blue-900 flex flex-col ${isHovered ? "w-[244px]" : ""}`}
                            // onMouseEnter={() => setIsNews(true)}
                            // onMouseLeave={() => setIsNews(false)}
                        >
                            <div className="flex-items-center w-full gap-2 mb-2">
                                <NewspaperIcon
                                    className="h-6 w-6"
                                    onClick={() => useOpen(menu?.domain || MAP_WEB_DOMAIN.CATEGORY, menu?.value, menu?.target || "_self")}
                                />
                                <div
                                    className={`justify-between ${isHovered ? "flex" : "hidden"} `}
                                    style={{
                                        width: "calc(100% - 32px)",
                                    }}
                                >
                                    <span onClick={() => useOpen(menu?.domain || MAP_WEB_DOMAIN.CATEGORY, menu?.value)}>{menu?.name}</span>
                                    {isNews ? (
                                        <UpOutlined style={{ color: "#666666" }} onClick={() => setIsNews(false)} />
                                    ) : (
                                        <DownOutlined style={{ color: "#666666" }} onClick={() => setIsNews(true)} />
                                    )}
                                </div>
                            </div>
                            <div
                                className={`flex flex-col justify-center w-[212px] finter-news ml-8 text-[#1E1E1E] ${isNews && isHovered ? "flex" : "hidden"}`}
                            >
                                {menu?.children?.map((e, idx) => {
                                    return <WebsiteSidebarItem isHovered={isHovered} item={e} key={idx} />;
                                })}
                            </div>
                        </div>
                    </div>
                    <div className="second-group-icon items-center space-y-6">
                        <a
                            href="tel:+842438245630"
                            target="_blank"
                            className={`px-6 flex-items-center gap-2 text-[#0B0C0D] hover:text-blue-900 ${isHovered ? "w-[240px]" : ""}`}
                            aria-label={t("tund.help")}
                        >
                            <QuestionMarkCircleIcon className="h-6 w-6" />
                            <span className={`${isHovered ? "block" : "hidden"}`}>{t("tund.help")}</span>
                        </a>
                        <a
                            href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/contact-us")}
                            target="_blank"
                            className={`px-6 flex-items-center gap-2 text-[#0B0C0D] hover:text-blue-900 ${isHovered ? "w-[240px]" : ""}`}
                            aria-label={t("tund.send_feedback")}
                        >
                            <PencilSquareIcon className="h-6 w-6" />
                            <span className={`${isHovered ? "block" : "hidden"}`}>{t("tund.send_feedback")}</span>
                        </a>
                        <hr
                            className={`mx-6 ${isHovered ? "w-[240px]" : "w-[24px]"} `}
                            style={{
                                border: "1px solid #0000001A",
                            }}
                        />
                        <div className={` ${isHovered ? "px-6" : "px-1 text-center"}`}>
                            <span className="text-[#666666] font-inter-by">Powered by </span>
                            <span className="finter-tech text-[#0B0C0D] cp-hover" onClick={() => window.open("https://techcity.cloud/", "_blank")}>
                                Techcity
                            </span>
                        </div>
                    </div>
                </div>
            </aside>
        </Affix>
    );
};

export default WebsiteSidebar;
