'use client';

import {
    EnvelopeIcon,
    EyeIcon,
    EyeSlashIcon,
    LockClosedIcon,
} from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import GoogleIcon from '@/components/Icons/GoogleIcon';
import AppleIcon from '@/components/Icons/AppleIcon';
import VietNamIcon from '@/components/Icons/VietNamIcon';
import { useAuth } from '@/providers/auth';
import { Button, notification } from 'antd';
import { validateEmail } from '@/utils/common-utils';
import { postLogin, postRegister } from '@/modules/auth/post-login';
import { TOKEN_COOKIE_NAME } from '@/common/constant';
import { getHomeVietnam, getLinkLoginGoogle } from '@/utils/url-utils';

const SigninForm: React.FC = () => {
    const [show, setShow] = useState(false);
    const [repairshow, setRepairShow] = useState(false);
    const [email, setEmail] = useState<string>('test@gmail.com');
    const [password, setPassword] = useState<string>('Aa@123456');
    const [repairpassword, setRepairPassword] = useState('Aa@123456');
    const [loading, setLoading] = useState<boolean>(false);
    const { isMobile } = useAuth();

    async function LoginUser() {
        setLoading(true);

        postRegister(email, password).then((data) => {
            if (data.error != 0) {
                notification.error({
                    message: "Login Error",
                    description: data.message || `Đã có lỗi xảy ra`
                })
                setLoading(false);
            } else {
                notification.success({
                    message: "Register success",
                    description: `Please wait for page login`
                })
                window.open("/login", "_self");
            }
        }).catch((err) => {
            console.log('err', err);
            notification.error({
                message: "Error",
                description: `Đã có lỗi xảy ra`
            })
            setLoading(false);
        }).finally(() => {
        });
    }

    const handleCancle = () => {
        setLoading(true);
        window.open(getHomeVietnam(), "_self");
    }

    const handleLoginGoogle = () => {
        window.open(getLinkLoginGoogle(), '_self')
    }

    const handleRegister = () => {
        if (!password || !email || !repairpassword) {
            return;
        }
        if (!validateEmail(email)) {
            notification.error({
                message: "Error",
                description: `Email không hợp lệ`
            })
            return;
        }
        if (password.length < 8) {
            notification.error({
                message: "Error",
                description: `Password quá ngắn`
            })
            return;
        }
        if (password != repairpassword) {
            notification.error({
                message: "Error",
                description: `Password không giống confirm password`
            })
            return;
        }
        LoginUser()
    }

    if (isMobile) {
        return (
            <div className="flex h-screen" style={{ minHeight: 900 }}>
                <div
                    className="absolute w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg')",
                    }}
                >
                </div>
                <div className="relative px-8 py-14 flex items-center justify-center h-[840px] gap-4 w-full">
                    <div className="w-full max-w-md h-full flex flex-col justify-center bg-white">
                        <div className="flex flex-col items-center mt-4 px-8  gap-[12px]">
                            <div className="flex items-center">
                                <img src="https://vrviet.vn/vietnam/resource/IMAGE/2024/12/24/f25541706a394d788576c9e0e3cca9c3" alt="vietnam-icon" className="h-12 w-30" />
                            </div>
                            <div className="text-center text-[#142A6C] font-bold text-2xl">
                                <p className='mb-0 leading-35'>Đăng ký</p>
                                <p className='mb-0 leading-35'>trên Vietnam.vn</p>
                            </div>
                            <button
                                className="bg-white hover:bg-gray-100 text-gray-700 border-[#F7F7F7] 
                          py-2 px-4 shadow-md rounded-lg focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                                onClick={handleLoginGoogle}
                            >
                                <GoogleIcon className="h-5 w-5 text-white" />
                                Đăng ký bằng Google
                            </button>
                            <button
                                className="bg-white hover:bg-gray-100 text-gray-700 py-2 px-4 rounded 
                          focus:outline-none shadow-md focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                            >
                                <AppleIcon className="h-5 w-5" />
                                Đăng ký bằng Apple
                            </button>
                        </div>
                        <div className="relative flex py-5 items-center px-8">
                            <div className="flex-grow border-t border-gray-400"></div>
                            <span className="flex-shrink mx-4 text-gray-500">hoặc</span>
                            <div className="flex-grow border-t border-gray-400"></div>
                        </div>
                        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 flex-grow">
                            <div className="mb-4">
                                <label
                                    className="block text-gray-700 text-sm font-bold mb-2"
                                    htmlFor="username"
                                >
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
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label
                                    className="block text-gray-700 text-sm font-bold mb-2"
                                    htmlFor="password"
                                >
                                    Mật khẩu
                                </label>
                                <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                    <LockClosedIcon className="h-5 w-5 text-gray-400 " />
                                    <input
                                        className="w-full focus:outline-none ml-1"
                                        id="password"
                                        type={show ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Nhập mật khẩu"
                                    />
                                    {show ? (
                                        <EyeIcon className="h-5 w-5" onClick={() => setShow(false)} />
                                    ) : (
                                        <EyeSlashIcon
                                            className="h-5 w-5"
                                            onClick={() => setShow(true)}
                                        />
                                    )}
                                </div>
                            </div>
                            <div className="mb-6">
                                <label
                                    className="block text-gray-700 text-sm font-bold mb-2"
                                    htmlFor="password"
                                >
                                    Nhập lại mật khẩu
                                </label>
                                <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                    <LockClosedIcon className="h-5 w-5 text-gray-400 " />
                                    <input
                                        className="w-full focus:outline-none ml-1"
                                        type={repairshow ? 'text' : 'password'}
                                        value={repairpassword}
                                        onChange={(e) => setRepairPassword(e.target.value)}
                                        placeholder="Nhập lại mật khẩu"
                                    />
                                    {repairshow ? (
                                        <EyeIcon className="h-5 w-5" onClick={() => setRepairShow(false)} />
                                    ) : (
                                        <EyeSlashIcon
                                            className="h-5 w-5"
                                            onClick={() => setRepairShow(true)}
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center w-full flex-justify-between gap-6">
                                <Button
                                    type="primary"
                                    variant="solid"
                                    size="large"
                                    loading={loading}
                                    onClick={handleRegister}
                                    className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                >Đăng ký</Button>
                                <Button
                                    color="primary"
                                    variant="filled"
                                    size="large"
                                    loading={loading}
                                    onClick={handleCancle}
                                    className="w-full text-[#142A6C]"
                                >Hủy</Button>
                            </div>
                            <div className="mt-4 text-center">
                                <p className="text-sm text-gray-700">
                                    Chưa có tài khoản?{' '}
                                    <a
                                        href="/signup"
                                        className="text-primary hover:text-blue-700 font-bold"
                                    >
                                        Đăng kí
                                    </a>
                                </p>
                            </div>
                            <div className="mt-4 flex items-center">
                                <label className="text-sm text-gray-700" htmlFor="acceptTerms">
                                    Bạn đăng nhập là đồng ý với{' '}
                                    <a
                                        href="/terms"
                                        className="text-primary hover:text-blue-700 underline"
                                    >
                                        điều khoản sử dụng{' '}
                                    </a>
                                    và
                                    <a
                                        href="/terms"
                                        className="text-primary hover:text-blue-700 underline"
                                    >
                                        {' '}
                                        chính sách bảo mật{' '}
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
                    backgroundImage:
                        "url('https://www.vietnam.vn/wp-content/uploads/2024/10/ndo_br_f525c5123a388366da29-2410-1920x1282.jpeg')",
                }}
            >
                {/* Image on the left side */}
            </div>
            <div className="min-w-[460px] flex items-center justify-center h-full px-8">
                <div className="w-full max-w-md h-full flex flex-col justify-center pt-14">
                    <div className="flex flex-col items-center space-y-4 mb-6">
                        <div className="flex items-center">
                            <img src="https://vrviet.vn/vietnam/resource/IMAGE/2024/12/24/f25541706a394d788576c9e0e3cca9c3" alt="vietnam-icon" className="h-12 w-30" />
                        </div>
                        <div className="text-center text-[#142A6C] font-bold text-2xl">
                            <p className='mb-0 leading-35'>Đăng ký</p>
                            <p className='mb-0 leading-35'>trên Vietnam.vn</p>
                        </div>
                        <button
                            className="bg-white hover:bg-gray-100 text-gray-700 border-[#F7F7F7] 
                          py-2 px-4 shadow-md rounded-lg focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                            onClick={handleLoginGoogle}
                        >
                            <GoogleIcon className="h-5 w-5 text-white" />
                            Đăng ký bằng Google
                        </button>
                        <button
                            className="bg-white hover:bg-gray-100 text-gray-700 py-2 px-4 rounded 
                          focus:outline-none shadow-md focus:shadow-outline w-full flex flex-row items-center justify-center gap-3"
                        >
                            <AppleIcon className="h-5 w-5" />
                            Đăng ký bằng Apple
                        </button>
                    </div>
                    <div className="relative flex py-5 items-center">
                        <div className="flex-grow border-t border-gray-400"></div>
                        <span className="flex-shrink mx-4 text-gray-500">hoặc</span>
                        <div className="flex-grow border-t border-gray-400"></div>
                    </div>
                    <form className="bg-white rounded pt-6 flex-grow">
                        <div className="mb-4">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="username"
                            >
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
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="password"
                            >
                                Mật khẩu
                            </label>
                            <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                <LockClosedIcon className="h-5 w-5 text-gray-400 " />
                                <input
                                    className="w-full focus:outline-none ml-1"
                                    id="password"
                                    type={show ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Nhập mật khẩu"
                                />
                                {show ? (
                                    <EyeIcon className="h-5 w-5" onClick={() => setShow(false)} />
                                ) : (
                                    <EyeSlashIcon
                                        className="h-5 w-5"
                                        onClick={() => setShow(true)}
                                    />
                                )}
                            </div>
                        </div>
                        <div className="mb-6">
                            <label
                                className="block text-gray-700 text-sm font-bold mb-2"
                                htmlFor="password"
                            >
                                Nhập lại mật khẩu
                            </label>
                            <div className="flex flex-row items-center border rounded shadow appearance-none w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                                <LockClosedIcon className="h-5 w-5 text-gray-400 " />
                                <input
                                    className="w-full focus:outline-none ml-1"
                                    type={repairshow ? 'text' : 'password'}
                                    value={repairpassword}
                                    onChange={(e) => setRepairPassword(e.target.value)}
                                    placeholder="Nhập lại mật khẩu"
                                />
                                {repairshow ? (
                                    <EyeIcon className="h-5 w-5" onClick={() => setRepairShow(false)} />
                                ) : (
                                    <EyeSlashIcon
                                        className="h-5 w-5"
                                        onClick={() => setRepairShow(true)}
                                    />
                                )}
                            </div>
                        </div>
                        <div className="flex items-center w-full flex-justify-between gap-6">
                            <Button
                                type="primary"
                                variant="solid"
                                size="large"
                                loading={loading}
                                onClick={handleRegister}
                                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            >Đăng ký</Button>
                            <Button
                                color="primary"
                                variant="filled"
                                size="large"
                                loading={loading}
                                onClick={handleCancle}
                                className="w-full text-[#142A6C]"
                            >Hủy</Button>
                        </div>
                        <div className="mt-4 flex items-center">
                            <label className="text-sm text-gray-700" htmlFor="acceptTerms">
                                Bạn đăng nhập là đồng ý với{' '}
                                <a
                                    href="/terms"
                                    className="text-primary hover:text-blue-700 underline"
                                >
                                    điều khoản sử dụng{' '}
                                </a>
                                và
                                <a
                                    href="/terms"
                                    className="text-primary hover:text-blue-700 underline"
                                >
                                    {' '}
                                    chính sách bảo mật{' '}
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
