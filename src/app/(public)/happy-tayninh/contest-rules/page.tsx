import { getMetaSeo } from "@/utils/metaseo-utils";
import LayoutHappy from "../layout-happy";
import Image from "next/image";
import { getPostBySlug } from "@/modules/pages/get-post";
import { ImageRule } from "./client";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    const metaSeo = getMetaSeo({});
    return {
        ...metaSeo,
    };
}
function removeInternalLinks(html: string): string {
    return html.replace(/<a\s+[^>]*href="\/[^"]*"[^>]*>(.*?)<\/a>/gi, "$1");
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const post = await getPostBySlug("the-le-cuoc-thi-anh-video-tay-ninh-hanh-phuc-happy-tay-ninh-2025");

    return (
        <LayoutHappy>
            <div className="w-full font-merr-body-1 flex justify-center px-4">
                <div className="w-full max-w-[760px] space-y-6">
                    {/* Banner */}
                    <div className="w-full h-[200px] relative rounded-xl overflow-hidden">
                        <ImageRule />
                        <div className="w-full h-full flex-center flex-col absolute bg-black bg-opacity-40 text-center px-4">
                            <p className="finter-h1 text-gray-200 drop-shadow">THỂ LỆ CUỘC THI ẢNH, VIDEO</p>
                            <p className="font-merr-hp text-white drop-shadow-md">TÂY NINH HẠNH PHÚC – HAPPY TÂY NINH 2025</p>
                        </div>
                    </div>

                    {/* Nội dung bài viết */}
                    <div className="w-full">
                        <span className="block ant-typography font-semibold leading-5 text-blue-950 mb-4">{post?.description}</span>
                        <div dangerouslySetInnerHTML={{ __html: removeInternalLinks(post?.layout?.content || "") }} />
                    </div>
                </div>
            </div>
        </LayoutHappy>
    );
}
