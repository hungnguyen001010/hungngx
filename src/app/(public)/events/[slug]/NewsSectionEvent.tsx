'use client'
import { fetchPostsByAuthorIdAsync } from '@/action/postSlice';
import EmptyData from '@/components/EmptyData';
import { IAuthor } from '@/models/author';
import { RootState, useAppDispatch } from '@/store/store';
import { getTimeStatus } from '@/utils/dayutils';
import { Card, Col, Row } from 'antd';
// import { SectionCard } from './client/SectionCard';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { PostAuthorSectionCard } from '../../_components/client/PostAuthorSectionCard';

const NewsSectionEvent = ({ author }: { author?: IAuthor }) => {
    const dispatch = useAppDispatch();
    useEffect(() => {
        if (!author || !author?.userId) {
            return;
        }
        dispatch(fetchPostsByAuthorIdAsync({ authorId: author?.userName, page: 0, pageSize: 8, more: false }));
    }, [author, dispatch]);


    const posts = useSelector((state: RootState) => state.posts.posts);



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
            <div className={'grid grid-cols-1 md:grid-cols-4 gap-4'}>
                {posts.map((post, idx) => {
                    return (<PostAuthorSectionCard key={idx} post={post} height={198} smHeight={122} />)
                })}
            </div>
        </section>
    );
};

export default NewsSectionEvent;
