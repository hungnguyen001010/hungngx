'use client'

import { postLogin } from "@/modules/auth/post-login";
import { useState } from "react";


export default function FormLogin() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function LoginUser() {
        setLoading(true);

        const user = await postLogin(username, password);
        if (user == null) {
            alert('loginfai');
        }
        setLoading(false);
    }

    return (

        <div className="login-wrapper__body">
            <form
                className="cmn-form mt-30 verify-gcaptcha login-form"
            >
                <div className="form-group">
                    <label>Tài khoản</label>
                    <input
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        name="username"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Mật khẩu</label>
                    <input type="password" className="form-control" name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required />
                </div>
                <div className="d-flex flex-wrap justify-content-between">
                    <div className="form-check me-3">
                        <input
                            className="form-check-input"
                            name="remember"
                            type="checkbox"
                            id="remember"
                        />
                        <label className="form-check-label" htmlFor="remember">
                            Lưu đăng nhập
                        </label>
                    </div>
                    <a
                        href="/user/password/reset"
                        className="forget-text"
                    >
                        Quên mật khẩu?
                    </a>
                </div>
                <button
                    type="submit"
                    className="btn cmn-btn w-100"
                    disabled={!password || !username || password.length < 8}
                    onClick={e => {
                        e.preventDefault()
                        LoginUser()
                    }}
                >

                    {loading ? "..." : "Đăng nhập"}
                </button>
            </form>
        </div>
    );
}
