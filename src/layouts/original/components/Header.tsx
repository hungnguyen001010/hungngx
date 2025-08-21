"use client";

import { ChevronDownIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import VietNameseFlagIcon from "../../../components/Icons/VietNameseFlagIcon";
import EnglishFlagIcon from "../../../components/Icons/EnglishFlagIcon";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/providers/auth";
import ButtonLink from "@/components/client/common/btn-link";
import { UserInfo } from "./UserInfo";
import { LANG_COOKIE_NAME, MAP_WEB_DOMAIN, META_DATA, PUBLIC_DOMAIN_WEB } from "@/common/constant";
import Cookies from "js-cookie";
import FrenchIcon from "@/components/Icons/FrenchIcon";
import RussianFlagIcon from "@/components/Icons/RussianFlagIcon";
import ArabicFlagIcon from "@/components/Icons/ArabicFlagIcon";
import SpanishFlagIcon from "@/components/Icons/SpanishFlagIcon";
import ThaiFlagIcon from "@/components/Icons/ThaiFlagIcon";
import CambodianFlagIcon from "@/components/Icons/CambodianFlagIcon";
import KoreanFlagIcon from "@/components/Icons/KoreanFlagIcon";
import JapaneseFlagIcon from "@/components/Icons/JapaneseFlagIcon";
import GermanFlagIcon from "@/components/Icons/GermanFlagIcon";
import FrenchFlagIcon from "@/components/Icons/FrenchFlagIcon";
import { Button } from "antd";
import React from "react";
import { CloseOutlined } from "@ant-design/icons";

interface LanguageOption {
    icon: JSX.Element;
    text: string;
    textMB: string;
    value: string;
}

const AuthenTitle = () => {
    const { profile } = useAuth();
    const { t, getLink, isMobile } = useAuth();
    const pathname = usePathname();

    if (
        !profile ||
        !profile.displayName ||
        pathname.startsWith("/login") ||
        pathname.startsWith("/otp-password") ||
        pathname.startsWith("/otp-password") ||
        pathname.startsWith("/signin") ||
        pathname.startsWith("/signup")
    ) {
        return (
            <Button
                type="primary"
                style={{ backgroundColor: "#E44C15" }}
                onClick={() => {
                    let url = getLink(MAP_WEB_DOMAIN.ID, "login");
                    if (typeof window !== "undefined") {
                        url = url + "?callback=" + encodeURIComponent(window.location.href);
                    }
                    window.open(url, "_self");
                }}
                className="w-[115px] h-[40px]"
            >
                {t("share.login")}
            </Button>
        );
    }
    return <UserInfo profile={profile} />;
};

const Header = ({ vLang }: { vLang: string }) => {
    const { t, lang, setLang, getStatic } = useAuth();
    const [text, setText] = useState<string>("");

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const LANGE_OPTIONS = [
        {
            icon: <VietNameseFlagIcon />,
            text: "Tiếng Việt",
            textMB: "VN",
            value: "vi",
        },
        {
            icon: <EnglishFlagIcon />,
            text: "English",
            textMB: "EN",
            value: "en",
        },
        {
            icon: <FrenchFlagIcon />,
            text: "Français",
            textMB: "FR",
            value: "fr",
        },
        {
            icon: <GermanFlagIcon />,
            text: "Deutsch",
            textMB: "DE",
            value: "de",
        },
        {
            icon: <JapaneseFlagIcon />,
            text: "日本語",
            textMB: "JA",
            value: "ja",
        },
        {
            icon: <KoreanFlagIcon />,
            text: "한국어",
            textMB: "KO",
            value: "ko",
        },
        {
            icon: <RussianFlagIcon />,
            text: "Русский",
            textMB: "RU",
            value: "ru",
        },
        {
            icon: <ArabicFlagIcon />,
            text: "العربية",
            textMB: "AR",
            value: "ar",
        },
        {
            icon: <SpanishFlagIcon />,
            text: "Español",
            textMB: "ES",
            value: "es",
        },
        {
            icon: <ThaiFlagIcon />,
            text: "ไทย",
            textMB: "TH",
            value: "th",
        },
        {
            icon: <CambodianFlagIcon />,
            text: "ភាសាខ្មែរ",
            textMB: "KM",
            value: "km",
        },
    ];
    const handleOnClick = () => {
        if (text) {
            useOpen(MAP_WEB_DOMAIN.SEARCH, `?text=${encodeURIComponent(text)}`);
        } else {
            useOpen(MAP_WEB_DOMAIN.SEARCH, ``);
        }
    };

    const [selectedOption, setSelectedOption] = useState<LanguageOption>(LANGE_OPTIONS.find(e => e.value == vLang) || LANGE_OPTIONS[0]);

    const { isMobile, useOpen, gotoHome, getLink } = useAuth();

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

    if (
        isMobile &&
        (pathname.startsWith("/login") ||
            pathname.startsWith("/otp-password") ||
            pathname.startsWith("/otp-password") ||
            pathname.startsWith("/signin") ||
            pathname.startsWith("/signup"))
    ) {
        return <React.Fragment></React.Fragment>;
    }

    if (isMobile) {
        return (
            <header
                className=" shadow w-full bg-[#FFFCE8] bg-no-repeat bg-cover"
                style={{
                    backgroundImage: `url(${getStatic("/images/custom/headerbg.png")})`,
                }}
            >
                <div className="mx-auto flex justify-between items-center px-4">
                    <div className="flex items-center">
                        <h2>
                            <a href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/", "_self")} title={META_DATA.title}>
                                <img className="h-12 w-22 cp-hover" alt={META_DATA.title} src={getStatic("/images/vietnam-logo.png")} />
                            </a>
                        </h2>
                    </div>
                    <div className="flex items-center gap-4 py-4">
                        <div className="flex-center w-10 h-10">
                            <MagnifyingGlassIcon className="h-[28px] w-[28px]  text-white" onClick={() => handleOnClick()} />
                        </div>
                        <div className="flex-grow-1 min-w-14">
                            <button onClick={toggleDropdown} className="py-2 rounded flex items-center gap-1 h-10 justify-between">
                                <span className="flex-center gap-2 font-inter-body-small  text-white">
                                    {selectedOption.icon}
                                    {selectedOption.textMB}
                                </span>
                                <ChevronDownIcon className="h-4 w-4  text-white" />
                            </button>
                            {dropdownOpen && (
                                <div
                                    className="absolute right-0 w-full mt-2 bg-white border rounded shadow-lg"
                                    style={{
                                        height: LANGE_OPTIONS?.length * 41 + "px",
                                        zIndex: 2,
                                    }}
                                >
                                    <div className="h-10 w-full flex-items-center justify-end text-#0B0C0D">
                                        <CloseOutlined className="w-4 h-4 mr-4" />
                                    </div>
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
                        <AuthenTitle />
                    </div>
                </div>
                <div className="flex-1 flex justify-center">
                    <img src={getStatic("/images/custom/slogan.png")} alt="Độc lập - Tự do - Hạnh phúc" className="object-contain rotate-[-6deg] max-w-80" />
                </div>
            </header>
        );
    }

    return (
        <header
            className=" shadow w-full bg-[#FFFCE8] bg-no-repeat bg-cover bg-center"
            style={{
                backgroundImage: `url(${getStatic("/images/custom/headerbg.png")})`,
            }}
        >
            <div className="mx-auto flex justify-between items-center pl-4 pr-8">
                <div className="flex items-center">
                    <h2>
                        <a href={getLink(MAP_WEB_DOMAIN.VIETNAM, "/", "_self")} title={META_DATA.title}>
                            <img className="h-16 w-34 cp-hover" alt={META_DATA.title} src={getStatic("/images/vietnam-logo.png")} />
                        </a>
                    </h2>
                </div>
                <div className="flex-1 flex justify-start px-10">
                    <img
                        src={getStatic("/images/custom/slogan.png")}
                        alt="Độc lập - Tự do - Hạnh phúc"
                        className="object-contain rotate-[-6deg]  max-w-25 h-[80px]"
                    />
                </div>
                <div className="flex items-center py-2 gap-6">
                    <div className="relative flex-grow-2 max-w-md w-[400px] h-10">
                        <input
                            type="text"
                            onChange={e => setText(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && handleOnClick()}
                            className="rounded-md p-2 pl-10 h-full w-full focus:outline-none bg-[#F1F3F5]"
                            placeholder={t("share.search_content") + " ..."}
                        />
                        <MagnifyingGlassIcon className="h-5 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" onClick={() => handleOnClick()} />
                    </div>
                    <div className="relative flex-grow-1 min-w-14">
                        <button
                            onClick={toggleDropdown}
                            className="px-4 py-2 rounded bg-white hover:bg-gray-200 flex items-center gap-2 w-[180px] h-10 justify-between"
                        >
                            <span className="flex-center  text-[#A92A2B] gap-2">
                                {selectedOption.icon}
                                {selectedOption.text}
                            </span>
                            <ChevronDownIcon className="h-5 w-5 ml-2 text-[#A92A2B]" />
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
                                        className="px-4 py-2  text-[#A92A2B] hover:bg-gray-100 flex items-center"
                                        onClick={() => handleOptionClick(option)}
                                    >
                                        <span className="mr-4">{option.icon}</span>
                                        {option.text}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                    <AuthenTitle />
                </div>
            </div>
        </header>
    );
};

export default Header;
