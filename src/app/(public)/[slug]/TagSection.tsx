'use client'

import { IPostDetail } from "@/models/post";

interface ITagSectionProps {
    detailPost: IPostDetail;
}

const TagSection = (props: ITagSectionProps) => {
    const detailPost = props.detailPost;
    return (
        <div className="flex flex-wrap flex-items-center gap-2">
            <span style={{
                color: "#0B0C0D",
                fontFamily: "Inter",
                lineHeight: "16px",
                fontSize: "12px",
            }}>Chủ đề: </span>
            {detailPost?.tags?.map((tag) => {
                return (<a key={tag.tagId} href={`/tags/${tag.slug}`}
                    className="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 finter-caption hover:bg-blue-200 shadow-sm transition-all">{tag.label}</a>)
            })}
        </div>
    );
};

export default TagSection;
