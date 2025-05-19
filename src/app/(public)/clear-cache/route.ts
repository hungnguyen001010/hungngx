import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);

    const tags = searchParams.getAll("tag"); // Lấy danh sách tags
    console.log('recv clear tags', tags)
    if (tags && tags.length > 0) {
        tags.forEach(tag => revalidateTag(tag));
    } else {
        revalidatePath("/"); // Xóa cache toàn bộ trang
        revalidateTag("all");
        console.log('xoa all path')
    }

    return NextResponse.json({ message: "Cache cleared" });
}
