"use client";

import { EnvelopeIcon, EyeIcon, EyeSlashIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import GoogleIcon from "@/components/Icons/GoogleIcon";
import AppleIcon from "@/components/Icons/AppleIcon";
import VietNamIcon from "@/components/Icons/VietNamIcon";
import { useAuth } from "@/providers/auth";
import { Button, notification } from "antd";
import { validateEmail } from "@/utils/common-utils";
import { postLogin, postRegister, postSendMail } from "@/modules/auth/post-login";
import { TOKEN_COOKIE_NAME } from "@/common/constant";
import { getHomeVietnam, getS3URL } from "@/utils/url-utils";
import { CheckCircleFilled } from "@ant-design/icons";

const SendMailForm = ({ onChangeStep }: { onChangeStep: (id: string) => void }) => {
    const [show, setShow] = useState(false);
    const [repairshow, setRepairShow] = useState(false);
    const [email, setEmail] = useState<string>("test@gmail.com");
    const [password, setPassword] = useState<string>("Aa@123456");
    const [repairpassword, setRepairPassword] = useState("Aa@123456");
    const [loading, setLoading] = useState<boolean>(false);
    const { isMobile } = useAuth();
    const [error, setError] = useState<boolean>(false);
    const [msg, setMsg] = useState<string>("");

    const setErrorMsg = (msg: string) => {
        notification.error({
            message: "Error",
            description: msg,
        });
        setMsg(msg);
        setError(true);
    };

    async function ForgetPasswordUser() {
        setLoading(true);

        postSendMail(email)
            .then(data => {
                console.log("data", data);
                if (data.error != 0) {
                    setErrorMsg(data.message || "Đã có lỗi xảy ra");
                    setLoading(false);
                } else {
                    notification.success({
                        message: "Thành công",
                        description: `Send OTP thành công`,
                    });
                    onChangeStep(email);
                }
                setLoading(false);
            })
            .catch(err => {
                console.log("err", err);
                setErrorMsg("Đã có lỗi xảy ra");
                setLoading(false);
            })
            .finally(() => {});
    }

    const handleCancle = () => {
        setLoading(true);
        window.open(getHomeVietnam(), "_self");
    };

    const handleForgotPassword = () => {
        if (!email) {
            return;
        }
        if (!validateEmail(email)) {
            notification.error({
                message: "Error",
                description: `Email không hợp lệ`,
            });
            return;
        }
        ForgetPasswordUser();
    };

    if (isMobile) {
        return (
            <div className="flex h-screen" style={{ minHeight: 900 }}>
                <div
                    className="absolute w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg')",
                    }}
                ></div>
                <div className="relative px-8 py-14 flex items-center justify-center h-[840px] gap-4 w-full">
                    <div className="w-full max-w-md h-full flex flex-col justify-center bg-white">
                        <div className="flex flex-col items-center mt-4 px-8  gap-[12px]">
                            <div className="flex items-center">
                                <img
                                    src="https://vrviet.vn/vietnam/resource/IMAGE/2024/12/24/f25541706a394d788576c9e0e3cca9c3"
                                    alt="vietnam-icon"
                                    className="h-12 w-30"
                                />
                            </div>
                            <div className="text-center text-[#142A6C] font-bold text-2xl">
                                <p className="mb-0 leading-35">Quên mật khẩu</p>
                            </div>
                        </div>
                        {error && (
                            <div className={`w-full flex-items-center h-[72px] gap-3 ${error ? "bg-[#FEF2F2]" : "bg-[#ECFDF5]"}`}>
                                <CheckCircleFilled style={{ color: error ? "#F87171" : "#34D399" }} className="ml-4" />
                                <p className={`finter-left mb-0 max-w-[288px] ${error ? "text-red-700" : "text-[#047857]"}`}>{msg}</p>
                            </div>
                        )}
                        <div className="w-full flex-center mt-8">
                            <p className="finter-body-2 text-[#0B0C0D]">Nhập Email để lấy lại Mật khẩu</p>
                        </div>
                        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 flex-grow">
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                    Email
                                </label>
                                <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                    <EnvelopeIcon className="h-5 w-5 text-gray-400 " />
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
                            <div className="flex items-center w-full flex-justify-between gap-4">
                                <Button
                                    type="primary"
                                    variant="solid"
                                    size="large"
                                    loading={loading}
                                    onClick={handleForgotPassword}
                                    className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                >
                                    Gửi OTP
                                </Button>
                                <Button
                                    color="primary"
                                    variant="filled"
                                    size="large"
                                    loading={loading}
                                    onClick={handleCancle}
                                    className="w-full text-[#142A6C]"
                                >
                                    Quay lại
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex" style={{ minHeight: "max(calc(100vh - 80px), 600px)" }}>
            <div
                className="w-full bg-cover bg-center"
                style={{
                    backgroundImage: "url('https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg')",
                }}
            >
                {/* Image on the left side */}
            </div>
            <div className="min-w-[460px] flex items-center justify-center h-full px-8">
                <div className="w-full max-w-md h-full flex flex-col justify-center pt-14">
                    <div className="flex flex-col items-center space-y-4 mb-4 px-8">
                        <div className="flex items-center">
                            <img
                                src="https://vrviet.vn/vietnam/resource/IMAGE/2024/12/24/f25541706a394d788576c9e0e3cca9c3"
                                alt="vietnam-icon"
                                className="h-12 w-30"
                            />
                        </div>
                        <div className="text-center text-[#142A6C] font-bold text-2xl">
                            <p className="mb-0 leading-35">Quên mật khẩu</p>
                        </div>
                    </div>
                    {error && (
                        <div className={`w-full flex-items-center h-[72px] gap-3 mb-4 ${error ? "bg-[#FEF2F2]" : "bg-[#ECFDF5]"}`}>
                            <CheckCircleFilled style={{ color: error ? "#F87171" : "#34D399" }} className="ml-4" />
                            <p className={`finter-left mb-0 max-w-[288px] ${error ? "text-red-700" : "text-[#047857]"}`}>{msg}</p>
                        </div>
                    )}
                    <div className="w-full flex-center">
                        <p className="finter-body-2 text-[#0B0C0D]">Nhập Email để lấy lại Mật khẩu</p>
                    </div>
                    <form className="bg-white rounded flex-grow">
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                Email
                            </label>
                            <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                <EnvelopeIcon className="h-5 w-5 text-gray-400 " />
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
                        <div className="flex items-center w-full flex-justify-between gap-6">
                            <Button
                                type="primary"
                                variant="solid"
                                size="large"
                                loading={loading}
                                onClick={handleForgotPassword}
                                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            >
                                {"Lấy lại mật khẩu"}
                            </Button>
                            <Button color="primary" variant="filled" size="large" loading={loading} onClick={handleCancle} className="w-full text-[#142A6C]">
                                {"Quay lại trang chủ"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SendMailForm;
