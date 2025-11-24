"use client";

import { EnvelopeIcon, EyeIcon, EyeSlashIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import React, { useRef, useState } from "react";
import GoogleIcon from "@/components/Icons/GoogleIcon";
import AppleIcon from "@/components/Icons/AppleIcon";
import VietNamIcon from "@/components/Icons/VietNamIcon";
import { useAuth } from "@/providers/auth";
import { Button, notification } from "antd";
import { validateEmail } from "@/utils/common-utils";
import { postLogin, postRegister } from "@/modules/auth/post-login";
import { MAP_WEB_DOMAIN, PUBLIC_DOMAIN_WEB, RECAPTCHA_SITE_KEY, TOKEN_COOKIE_NAME } from "@/common/constant";
import { getHomeVietnam, getLinkLoginGoogle, getLinkVietnamPage } from "@/utils/url-utils";
import ReCAPTCHA from "react-google-recaptcha";

const SigninForm: React.FC = () => {
    const [show, setShow] = useState(false);
    const [repairshow, setRepairShow] = useState(false);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [repairpassword, setRepairPassword] = useState("");
    const [loading, setLoading] = useState<boolean>(false);
    const { isMobile, t, gotoLogin, getLink, getStatic, gotoHome } = useAuth();
    const recaptchaPCRef = useRef(null);
    const recaptchaMBRef = useRef(null);
    const [tokenPC, setTokenPC] = useState("");
    const [tokenMB, setTokenMB] = useState("");

    async function LoginUser(isMB, token) {
        setLoading(true);

        postRegister(email, password, token)
            .then(data => {
                if (data.error != 0) {
                    notification.error({
                        message: "Login Error",
                        description: data.message || `Đã có lỗi xảy ra`,
                    });
                    setTokenMB("");
                    setTokenPC("");
                    if (isMB) {
                        recaptchaMBRef?.current?.reset();
                    } else {
                        recaptchaPCRef?.current?.reset();
                    }
                    setLoading(false);
                } else {
                    notification.success({
                        message: "Register success",
                        description: `Please wait for page login`,
                    });
                    gotoLogin();
                }
            })
            .catch(err => {
                console.log("err", err);
                notification.error({
                    message: "Error",
                    description: `Đã có lỗi xảy ra`,
                });
                setTokenMB("");
                setTokenPC("");
                if (isMB) {
                    recaptchaMBRef?.current?.reset();
                } else {
                    recaptchaPCRef?.current?.reset();
                }
                setLoading(false);
            })
            .finally(() => {});
    }

    const handleCancle = () => {
        setLoading(true);
        getHomeVietnam();
    };

    const handleLoginGoogle = () => {
        window.open(getLinkLoginGoogle(), "_self");
    };

    const handleRegisterPC = () => {
        handleRegister(false, tokenPC);
    };
    const handleRegisterMB = () => {
        handleRegister(true, tokenMB);
    };
    const handleRegister = (isMB, token) => {
        if (!password || !email || !repairpassword) {
            return;
        }
        if (!validateEmail(email)) {
            notification.error({
                message: "Error",
                description: `Email không hợp lệ`,
            });
            return;
        }
        if (password.length < 8) {
            notification.error({
                message: "Error",
                description: `Password quá ngắn`,
            });
            return;
        }
        if (password != repairpassword) {
            notification.error({
                message: "Error",
                description: `Password không giống confirm password`,
            });
            return;
        }
        LoginUser(isMB, token);
    };

    if (isMobile) {
        return (
            <div className="flex" style={{ minHeight: "max(calc(100vh - 80px), 600px)" }}>
                <div
                    className="absolute w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('" + getStatic("/assets/images/ip-banner.jpeg") + "')",
                    }}
                ></div>
                <div className="relative px-8 py-14 flex items-center justify-center h-[840px] gap-4 w-full">
                    <div className="w-full max-w-md h-full flex flex-col justify-center bg-white">
                        <div className="flex flex-col items-center mt-4 px-8  gap-[12px]">
                            <div className="flex items-center">
                                <img src={getStatic("/assets/images/full-logo.png")} alt="vietnam-icon" className="h-12 w-30" onClick={() => gotoHome()} />
                            </div>
                            <div className="text-center text-[#142A6C] font-bold text-2xl">
                                <p className="mb-0 leading-35">{t("share.register")}</p>
                                <p className="mb-0 leading-35">{t("page.signup.in_vietnam")}</p>
                            </div>
                            <button
                                className="bg-white hover:bg-gray-100 text-gray-700 border-[#F7F7F7] 
                          py-2 px-4 shadow-md rounded-lg focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                                onClick={handleLoginGoogle}
                            >
                                <GoogleIcon className="h-5 w-5 text-white" />
                                {t("page.signup.login_google")}
                            </button>
                            <button
                                className="bg-white hover:bg-gray-100 text-gray-700 py-2 px-4 rounded 
                          focus:outline-none shadow-md focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                            >
                                <AppleIcon className="h-5 w-5" />
                                {t("page.signup.login_apple")}
                            </button>
                        </div>
                        <div className="relative flex py-5 items-center px-8">
                            <div className="flex-grow border-t border-gray-400"></div>
                            <span className="flex-shrink mx-4 text-gray-500">hoặc</span>
                            <div className="flex-grow border-t border-gray-400"></div>
                        </div>
                        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 flex-grow">
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                    Email
                                </label>
                                <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                    <EnvelopeIcon className="h-5 w-5 text-[#666666] " />
                                    <input
                                        className="w-full focus:outline-none ml-1"
                                        id="username"
                                        type="text"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                    {t("share.password")}
                                </label>
                                <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                    <LockClosedIcon className="h-5 w-5 text-[#666666] " />
                                    <input
                                        className="w-full focus:outline-none ml-1"
                                        id="password"
                                        type={show ? "text" : "password"}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        placeholder="Enter password"
                                    />
                                    {show ? (
                                        <EyeIcon className="h-5 w-5" onClick={() => setShow(false)} />
                                    ) : (
                                        <EyeSlashIcon className="h-5 w-5" onClick={() => setShow(true)} />
                                    )}
                                </div>
                            </div>
                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                    {t("share.repair_password")}
                                </label>
                                <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                    <LockClosedIcon className="h-5 w-5 text-[#666666] " />
                                    <input
                                        className="w-full focus:outline-none ml-1"
                                        type={repairshow ? "text" : "password"}
                                        value={repairpassword}
                                        onChange={e => setRepairPassword(e.target.value)}
                                        placeholder="Enter password"
                                    />
                                    {repairshow ? (
                                        <EyeIcon className="h-5 w-5" onClick={() => setRepairShow(false)} />
                                    ) : (
                                        <EyeSlashIcon className="h-5 w-5" onClick={() => setRepairShow(true)} />
                                    )}
                                </div>
                            </div>
                            <ReCAPTCHA
                                className="flex items-center w-full flex-justify-between gap-6"
                                sitekey={RECAPTCHA_SITE_KEY}
                                onChange={token => setTokenMB(token)}
                                ref={recaptchaMBRef}
                            />
                            <div className="flex items-center w-full flex-justify-between gap-6">
                                <Button
                                    type="primary"
                                    variant="solid"
                                    size="large"
                                    loading={loading}
                                    disabled={!tokenMB || tokenMB.length == 0}
                                    onClick={handleRegisterMB}
                                    className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                >
                                    {t("share.register")}
                                </Button>
                                <Button
                                    color="primary"
                                    variant="filled"
                                    size="large"
                                    loading={loading}
                                    onClick={handleCancle}
                                    className="w-full text-[#142A6C]"
                                >
                                    {t("share.cancel")}
                                </Button>
                            </div>
                            <div className="mt-4 flex items-center">
                                <label className="text-sm text-gray-700" htmlFor="acceptTerms">
                                    Bạn đăng ký là đồng ý với{" "}
                                    <a href={getLink(MAP_WEB_DOMAIN.POST, "/terms-of-use", "_blank")} className="text-primary hover:text-blue-700 underline">
                                        điều khoản sử dụng{" "}
                                    </a>
                                    và
                                    <a href={getLink(MAP_WEB_DOMAIN.POST, "/privacy-policy", "_blank")} className="text-primary hover:text-blue-700 underline">
                                        {" "}
                                        chính sách bảo mật{" "}
                                    </a>
                                    của VietNam.vn
                                </label>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen" style={{ minHeight: 900 }}>
            <div
                className="w-full bg-cover bg-center"
                style={{
                    backgroundImage: "url('" + getStatic("/assets/images/ip-banner.jpeg") + "')",
                }}
            >
                {/* Image on the left side */}
            </div>
            <div className="min-w-[460px] flex items-center justify-center h-full px-8">
                <div className="w-full max-w-md h-full flex flex-col justify-center pt-14">
                    <div className="flex flex-col items-center space-y-4 mb-6">
                        <div className="flex items-center">
                            <img src={getStatic("/assets/images/full-logo.png")} alt="vietnam-icon" className="h-12 w-30" onClick={() => gotoHome()} />
                        </div>
                        <div className="text-center text-[#142A6C] font-bold text-2xl">
                            <p className="mb-0 leading-35">{t("share.register")}</p>
                            <p className="mb-0 leading-35">{t("page.signup.in_vietnam")}</p>
                        </div>
                        <button
                            className="bg-white hover:bg-gray-100 text-gray-700 border-[#F7F7F7] 
                          py-2 px-4 shadow-md rounded-lg focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                            onClick={handleLoginGoogle}
                        >
                            <GoogleIcon className="h-5 w-5 text-white" />
                            {t("page.signup.login_google")}
                        </button>
                        <button
                            className="bg-white hover:bg-gray-100 text-gray-700 py-2 px-4 rounded 
                          focus:outline-none shadow-md focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                        >
                            <AppleIcon className="h-5 w-5" />
                            {t("page.signup.login_apple")}
                        </button>
                    </div>
                    <div className="relative flex py-5 items-center">
                        <div className="flex-grow border-t border-gray-400"></div>
                        <span className="flex-shrink mx-4 text-gray-500 lowercase">{t("share.or")}</span>
                        <div className="flex-grow border-t border-gray-400"></div>
                    </div>
                    <form className="bg-white rounded pt-6 flex-grow">
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                Email
                            </label>
                            <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                <EnvelopeIcon className="h-5 w-5 text-[#666666] " />
                                <input
                                    className="w-full focus:outline-none ml-1"
                                    id="username"
                                    type="text"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                {t("share.password")}
                            </label>
                            <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                <LockClosedIcon className="h-5 w-5 text-[#666666] " />
                                <input
                                    className="w-full focus:outline-none ml-1"
                                    id="password"
                                    type={show ? "text" : "password"}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                />
                                {show ? (
                                    <EyeIcon className="h-5 w-5" onClick={() => setShow(false)} />
                                ) : (
                                    <EyeSlashIcon className="h-5 w-5" onClick={() => setShow(true)} />
                                )}
                            </div>
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                {t("share.repair_password")}
                            </label>
                            <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                <LockClosedIcon className="h-5 w-5 text-[#666666] " />
                                <input
                                    className="w-full focus:outline-none ml-1"
                                    type={repairshow ? "text" : "password"}
                                    value={repairpassword}
                                    onChange={e => setRepairPassword(e.target.value)}
                                    placeholder="Enter password"
                                />
                                {repairshow ? (
                                    <EyeIcon className="h-5 w-5" onClick={() => setRepairShow(false)} />
                                ) : (
                                    <EyeSlashIcon className="h-5 w-5" onClick={() => setRepairShow(true)} />
                                )}
                            </div>
                        </div>
                        <ReCAPTCHA
                            className="flex items-center w-full flex-justify-between gap-6"
                            sitekey={RECAPTCHA_SITE_KEY}
                            onChange={token => setTokenPC(token)}
                            ref={recaptchaPCRef}
                        />
                        <div className="flex items-center w-full flex-justify-between gap-6">
                            <Button
                                type="primary"
                                variant="solid"
                                size="large"
                                loading={loading}
                                disabled={!tokenPC || tokenPC.length == 0}
                                onClick={handleRegisterPC}
                                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            >
                                {t("share.register")}
                            </Button>
                            <Button color="primary" variant="filled" size="large" loading={loading} onClick={handleCancle} className="w-full text-[#142A6C]">
                                {t("share.cancel")}
                            </Button>
                        </div>
                        <div className="mt-4 flex items-center">
                            <label className="text-sm text-gray-700" htmlFor="acceptTerms">
                                Bạn đăng ký là đồng ý với{" "}
                                <a href={getLink(MAP_WEB_DOMAIN.POST, "/terms-of-use", "_blank")} className="text-primary hover:text-blue-700 underline">
                                    điều khoản sử dụng{" "}
                                </a>
                                và
                                <a href={getLink(MAP_WEB_DOMAIN.POST, "/privacy-policy", "_blank")} className="text-primary hover:text-blue-700 underline">
                                    {" "}
                                    chính sách bảo mật{" "}
                                </a>
                                của VietNam.vn
                            </label>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SigninForm;
