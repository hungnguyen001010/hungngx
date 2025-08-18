import { getMetaSeo } from "@/utils/metaseo-utils";
import LayoutHappy from "../layout-happy";
import { getPostBySlug } from "@/modules/pages/get-post";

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
    const post = await getPostBySlug("huong-dan-tham-gia-dang-ky-va-gui-tac-pham-du-thi-happy-viet-nam");

    return (
        <LayoutHappy>
            <div className="w-full font-merr-body-1 flex justify-center px-4">
                <div className="w-full max-w-[760px] space-y-6">
                    <div className="w-full">
                        <span className="block ant-typography font-semibold leading-5 text-blue-950 mb-4">{post?.description}</span>
                        <div dangerouslySetInnerHTML={{ __html: removeInternalLinks(post?.layout?.content || "") }} />
                    </div>
                </div>
            </div>
        </LayoutHappy>
    );
}
