'use client'
import { getPostByCategories, getPostByTags, getPostByUsers } from '@/modules/pages/get-post';
// import { SectionCard } from './client/SectionCard';
import React from 'react';

const NewsSectionEvent = ({ }) => {
    const posts = [];

    if (!posts) {
        return (
            <section className="container mx-auto p-4">
                <h2 className="text-2xl font-bold mb-4">{"Bài viết liên quan"}
                    Không có nội dung nào để show
                </h2>
            </section>
        )
    }

    return (
        <section className="section-container container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">{"Bài viết liên quan"}</h2>

        </section>
    );
};

export default NewsSectionEvent;
