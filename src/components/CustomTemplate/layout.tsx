import { getCategoryBySlug } from "@/modules/categories/get-category";
import { getPostByCategoryAndChild } from "@/modules/pages/get-post";
import SectionCustom from "./Section";

interface Props {
    slug?: string;
    id?: string;
    child?: number;
    limit?: number;
    tick?: number;
    titleBg: string;
}

export async function CustomSectionCategory({ slug, id, child, limit, tick, titleBg }: Props) {
    let postCate = null;
    if (!id || id.length <= 0) {
        postCate = await getCategoryBySlug(slug);
        id = postCate?.categoryId;
    }

    const postRes = await getPostByCategoryAndChild(id, limit, child, tick);

    return <SectionCustom category={postRes?.category} posts={postRes?.listNewsPage || []} titleBg={titleBg} />;
}
