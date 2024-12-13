'use client'
import EmptyData from '@/components/EmptyData';
import { getPostByCategories, getPostByTags, getPostByUsers } from '@/modules/pages/get-post';
// import { SectionCard } from './client/SectionCard';
import React from 'react';

const NewsSectionEvent = ({ }) => {
    const posts = [];

    if (!posts || posts.length == 0) {
        return (
            <section className="container mx-auto p-4 max-w-[1192px]">
                <h2 className="text-2xl font-bold mb-4 text-[#142A6C]">
                    {"Bài viết liên quan"}
                </h2>
                <EmptyData text={"Hiện tại không có tin tức nào để hiển thị"} />
            </section>
        )
    }

    return (
        <section className="section-container container mx-auto p-4 max-w-[1192px]">
            <h2 className="text-2xl font-bold mb-4 text-[#142A6C]">
                {"Bài viết liên quan"}
            </h2>

        </section>
    );
};

export default NewsSectionEvent;
