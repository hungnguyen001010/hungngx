import { getMetaSeo } from "@/utils/metaseo-utils";
import LayoutHappy from "../layout-happy";
import Image from "next/image";
<<<<<<< HEAD
import { getPostBySlug } from "@/modules/pages/get-post";
import { ImageRule } from "./client";
=======
import anhrule from "@/assests/images/happy-vietnam/anhrule_happy.jpg";
import { ClientCompment } from "./client";
import { getPostBySlug } from "@/modules/pages/get-post";
>>>>>>> a9d6c3a8b8226c0165e50519a97e1ae7fd6d3948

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
<<<<<<< HEAD
    const post = await getPostBySlug("the-le-cuoc-thi-anh-video-nghe-an-hanh-phuc-happy-nghe-an-2025");
=======
    const post = await getPostBySlug("the-le-cuoc-thi-anh-video-viet-nam-hanh-phuc-happy-nghean-2025");
>>>>>>> a9d6c3a8b8226c0165e50519a97e1ae7fd6d3948

    return (
        <LayoutHappy>
            <div className="w-full font-merr-body-1 flex justify-center px-4">
                <div className="w-full max-w-[760px] space-y-6">
                    {/* Banner */}
                    <div className="w-full h-[200px] relative rounded-xl overflow-hidden">
<<<<<<< HEAD
                        <ImageRule />
                        <div className="w-full h-full flex-center flex-col absolute bg-black bg-opacity-40 text-center px-4">
                            <p className="finter-h1 text-gray-200 drop-shadow">THỂ LỆ CUỘC THI ẢNH, VIDEO</p>
                            <p className="font-merr-hp text-white drop-shadow-md">NGHỆ AN HẠNH PHÚC – HAPPY NGHỆ AN 2025</p>
=======
                        <Image src={anhrule} alt="Happy" className="w-full absolute h-[200px] object-cover" />
                        <div className="w-full h-full flex-center flex-col absolute bg-black bg-opacity-40 text-center px-4">
                            <p className="finter-h1 text-gray-200 drop-shadow">THỂ LỆ CUỘC THI ẢNH, VIDEO</p>
                            <p className="font-merr-hp text-white drop-shadow-md">VIỆT NAM HẠNH PHÚC – HAPPY VIETNAM 2025</p>
>>>>>>> a9d6c3a8b8226c0165e50519a97e1ae7fd6d3948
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
