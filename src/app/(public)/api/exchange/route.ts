import { NextResponse } from "next/server";

export async function GET() {
    try {
        const pageUrl = "https://www.agribank.com.vn/vn/ty-gia";

        const res = await fetch(pageUrl, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
                "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
            },
            next: { revalidate: 7200 },
        });

        if (!res.ok) {
            return NextResponse.json({ ok: false, message: `Fetch failed: ${res.status}` }, { status: 502 });
        }

        const html = await res.text();

        // 1) Lấy section tỷ giá
        const sectionMatch = html.match(/<section[^>]*class=["'][^"']*bl_cctinhtoan[^"']*["'][^>]*>([\s\S]*?)<\/section>/i);
        if (!sectionMatch) {
            return NextResponse.json({ ok: false, message: "Không tìm thấy section.bl_cctinhtoan" }, { status: 500 });
        }

        let sectionHtml = `<section class="bl_cctinhtoan width_common">${sectionMatch[1]}</section>`;

        // bỏ calendar
        sectionHtml = sectionHtml.replace(/<div[^>]*ccy_blog_date[^>]*>[\s\S]*id=["']datePickerFa["'][\s\S]*id=["']dateStart["'][\s\S]*?<\/div>/i, "");

        // 2) Lấy dateStart (nếu có)
        const dateMatch = sectionHtml.match(/<input[^>]*id=["']dateStart["'][^>]*value=["']([^"']+)["']/i);
        const date = dateMatch ? dateMatch[1] : null;

        return NextResponse.json({
            ok: true,
            date,
            html: sectionHtml,
        });
    } catch (e: any) {
        return NextResponse.json({ ok: false, message: e?.message || "Unknown error" }, { status: 500 });
    }
}
