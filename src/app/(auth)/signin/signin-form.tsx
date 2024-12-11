'use client';
import { Input, notification, Typography } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone, LockOutlined, MailOutlined } from '@ant-design/icons';

import { Button } from "antd";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { postCreateUser } from '@/modules/auth/post-create-user';

const socialButtonStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '20px',
    backgroundColor: '#F7F7F7',
    border: '1px solid #ddd',
    borderRadius: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
};

const iconStyle = {
    width: '24px',
    height: '24px',
    marginRight: '10px'
};

const inputStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    fontSize: '14px'
};

const loginButtonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#1a237e',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    marginTop: '10px',
    cursor: 'pointer'
};
const SigninForm: React.FC = () => {

    const [email, setEmail] = useState('testtk@gmail.com');
    const [password, setPassword] = useState('vG1yoeOFi7XtQDmJ');
    const [repairpassword, setRepairPassword] = useState('vG1yoeOFi7XtQDmJ');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };
    async function signinUser() {
        setLoading(true);

        const user = await postCreateUser(email, password);
        if (user == null) {
            notification.error({
                message: "Error",
                description: `Đã có lỗi xảy ra`
            })
        }
        setLoading(false);

        if (user != null) {
            window.open("/login", "_self");
        }
    }
    return (
        <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center', padding: '20px', color: "#0B0C0D" }}>
            <div style={{ marginBottom: '20px', justifyContent: "center", display: "flex", }}>
                <img src="https://media.techcity.cloud/vietnam.vn/2023/11/LogoVietnamvn_300x11_15112023.webp" alt="Logo" style={{ height: 80, width: 'auto' }} />
            </div>
            <div style={{ width: "100%", justifyContent: "center", display: "flex", marginBottom: "20px" }}>
                <p style={{ width: "180px", color: "#142A6C", lineHeight: "35px", fontSize: 23, font: "Merriweather" }}><b> &nbsp; &nbsp; Đăng nhập &nbsp;&nbsp; trên Vietnam.vn</b></p>
            </div>

            <button style={socialButtonStyle}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={iconStyle} >
                    <path fillRule="evenodd" clipRule="evenodd" d="M23.52 12.2728C23.52 11.4219 23.4436 10.6037 23.3018 9.81824H12V14.4601H18.4582C18.18 15.9601 17.3345 17.231 16.0636 18.0819V21.0928H19.9418C22.2109 19.0037 23.52 15.9273 23.52 12.2728Z" fill="#4285F4" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.9971 24C15.2371 24 17.9534 22.9255 19.9389 21.0928L16.0607 18.0818C14.9862 18.8018 13.6116 19.2273 11.9971 19.2273C8.87162 19.2273 6.22616 17.1164 5.28253 14.28H1.27344V17.3891C3.24798 21.3109 7.30617 24 11.9971 24Z" fill="#34A853" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.28545 14.2801C5.04545 13.5601 4.90909 12.791 4.90909 12.0001C4.90909 11.2091 5.04545 10.4401 5.28545 9.72005V6.61096H1.27636C0.463636 8.23096 0 10.0637 0 12.0001C0 13.9364 0.463636 15.7691 1.27636 17.3891L5.28545 14.2801Z" fill="#FBBC05" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.9971 4.77273C13.7589 4.77273 15.3407 5.37818 16.5843 6.56727L20.0262 3.12545C17.948 1.18909 15.2316 0 11.9971 0C7.30617 0 3.24798 2.68909 1.27344 6.61091L5.28253 9.72C6.22616 6.88364 8.87162 4.77273 11.9971 4.77273Z" fill="#EA4335" />
                </svg>
                Đăng kí bằng Google
            </button>
            <button style={socialButtonStyle}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
                    <path d="M21.2798 18.424C20.932 19.2275 20.5203 19.9672 20.0433 20.6472C19.393 21.5743 18.8606 22.216 18.4503 22.5724C17.8143 23.1573 17.1329 23.4568 16.4031 23.4739C15.8792 23.4739 15.2475 23.3248 14.5121 23.0224C13.7742 22.7214 13.0962 22.5724 12.4762 22.5724C11.826 22.5724 11.1286 22.7214 10.3827 23.0224C9.63565 23.3248 9.03383 23.4824 8.5737 23.498C7.87393 23.5278 7.17643 23.2197 6.4802 22.5724C6.03583 22.1848 5.48002 21.5204 4.81417 20.5791C4.09977 19.5739 3.51244 18.4084 3.05231 17.0795C2.55953 15.6442 2.3125 14.2543 2.3125 12.9087C2.3125 11.3673 2.64556 10.0379 3.31269 8.92385C3.83698 8.029 4.53449 7.32312 5.40747 6.80493C6.28045 6.28674 7.2237 6.02267 8.23951 6.00578C8.79532 6.00578 9.5242 6.1777 10.43 6.51559C11.3332 6.85462 11.9131 7.02655 12.1674 7.02655C12.3575 7.02655 13.0018 6.82552 14.094 6.42473C15.1268 6.05305 15.9985 5.89916 16.7126 5.95978C18.6477 6.11595 20.1015 6.87876 21.0683 8.25303C19.3377 9.30163 18.4816 10.7703 18.4986 12.6544C18.5142 14.122 19.0466 15.3432 20.0929 16.3129C20.5671 16.7629 21.0967 17.1107 21.6859 17.3578C21.5581 17.7283 21.4232 18.0832 21.2798 18.424ZM16.8418 0.960131C16.8418 2.11039 16.4216 3.18439 15.5839 4.17847C14.5731 5.36023 13.3505 6.04311 12.0246 5.93536C12.0077 5.79736 11.9979 5.65213 11.9979 5.49951C11.9979 4.39526 12.4786 3.21349 13.3323 2.24724C13.7585 1.75801 14.3005 1.35122 14.9579 1.02671C15.6138 0.707053 16.2342 0.530273 16.8177 0.5C16.8347 0.653772 16.8418 0.807554 16.8418 0.960116V0.960131Z" fill="black" />
                </svg>
                Đăng kí bằng Apple
            </button>

            <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
                <hr style={{ flex: 1 }} />
                <span style={{ padding: '0 10px' }}>hoặc</span>
                <hr style={{ flex: 1 }} />
            </div>

            <form>
                <div style={{ marginBottom: '20px' }}>
                    <div style={{ textAlign: 'left', lineHeight: '20px', marginBottom: '5px' }}>Email</div>
                    <Input size="large" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} prefix={<MailOutlined />} />
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <div style={{ textAlign: 'left', lineHeight: '20px', marginBottom: '5px' }}>Mật khẩu</div>
                    <Input.Password
                        size="large"
                        placeholder="Nhập mật khẩu"
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        prefix={<LockOutlined />}
                        iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <div style={{ textAlign: 'left', lineHeight: '20px', marginBottom: '5px' }}>Nhập lại mật khẩu</div>
                    <Input.Password
                        size="large"
                        placeholder="Nhập mật khẩu"
                        value={repairpassword} onChange={(e) => setRepairPassword(e.target.value)}
                        prefix={<LockOutlined />}
                        iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                    />
                </div>
                <Button
                    type="primary"
                    variant="solid"
                    size="large"
                    style={{
                        width: '100%',
                    }}
                    loading={loading}
                    onClick={() => {
                        if (!password || !email || !repairpassword) {
                            return;
                        }
                        if (repairpassword != password) {
                            notification.error({
                                message: "Error",
                                description: `Mật khẩu và nhập lại không gióng nhau`
                            })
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
                        signinUser();
                    }}
                >
                    Đăng Kí
                </Button>

            </form>
            <p style={{ fontSize: '12px', color: 'gray', marginTop: '20px' }}>
                Bạn đăng nhập là đồng ý với <a href="#" style={{ textDecoration: 'none', color: '#142A6C' }}><u>điều khoản sử dụng</u></a> và <a href="#" style={{ textDecoration: 'none', color: '#142A6C' }}><u>chính sách bảo mật</u></a> của TestThu.vn
            </p>
        </div>
    );
}

export default SigninForm;