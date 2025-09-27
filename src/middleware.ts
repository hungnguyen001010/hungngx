import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    const { pathname, host } = req.nextUrl;

    if (!pathname.startsWith("/_next") && !pathname.startsWith("/__next")) {
        // console.log('recv ', req.url, ' pathname: ', pathname);
    }

    // Kiểm tra nếu đường dẫn chứa ngôn ngữ (e.g., /en, /fr)
    const match = pathname.match(/^\/(en|fr|de|ja|ko|ar|es|ru|th|km|id|pt|hi|ur|tr|bn|fa|pl|ms|uk|nl|ro|el|hu|sv|cs|he|no)(\/.*|$)/);
    if (match) {
        const lang = match[1]; // Lấy giá trị ngôn ngữ (en hoặc fr)

        // Tạo URL mới không chứa ngôn ngữ
        const newPathname = pathname.replace(/^\/(en|fr|de|ja|ko|ar|es|ru|th|km|id|pt|hi|ur|tr|bn|fa|pl|ms|uk|nl|ro|el|hu|sv|cs|he|no)/, "");
        const url = req.nextUrl.clone();
        url.pathname = newPathname || "/"; // Đảm bảo không có đường dẫn trống

        // Thêm header X-VLang
        const response = NextResponse.rewrite(url);
        response.headers.set("X-VLang", lang);

        return response;
    }
    if (
        host.startsWith("id.") &&
        !(pathname.startsWith("/login") || pathname.startsWith("/logout") || pathname.startsWith("/signup") || pathname.startsWith("/forgot-password"))
    ) {
        const url = req.nextUrl.clone();
        url.pathname = `/login`;
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}
