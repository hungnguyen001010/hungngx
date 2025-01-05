"use client";

import { IPostDetail } from "@/models/post";
import { useAuth } from "@/providers/auth";

interface ITagSectionProps {
    detailPost: IPostDetail;
}

const TagSection = (props: ITagSectionProps) => {
    const detailPost = props.detailPost;
    const { t } = useAuth();
    if (!detailPost?.tags || detailPost?.tags.length == 0) {
        return;
    }
    return (
        <div className="flex flex-wrap flex-items-center gap-2">
            <span
                style={{
                    color: "#0B0C0D",
                    fontFamily: "Inter",
                    lineHeight: "16px",
                    fontSize: "12px",
                }}
            >
                {t("page.manager_tag.key")}:{" "}
            </span>
            {detailPost?.tags?.map(tag => {
                return (
                    <a
                        key={tag.tagId}
                        href={`/tag/${tag.slug}`}
                        className="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 finter-caption hover:bg-blue-200 shadow-sm transition-all"
                    >
                        {tag.label}
                    </a>
                );
            })}
        </div>
    );
};

export default TagSection;
