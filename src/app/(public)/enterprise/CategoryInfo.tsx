"use client";

import { IPost } from "@/models/post";
import { useEffect, useState } from "react";
import { ICategory } from "@/models/category";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchPostsByCategoryTypeAsync } from "@/action/postSlice";
import { Button } from "antd";
import { PostAuthorSectionCard } from "@/components/PostAuthorSectionCard";
import { useAuth } from "@/providers/auth";
import EmptyData from "@/components/EmptyData";

const CategoryInfo = ({ category, categoryChild }: { category: ICategory; categoryChild: ICategory[] }) => {
    const dispatch = useAppDispatch();
    const posts = useSelector((state: RootState) => state.posts.posts);
    const page = useSelector((state: RootState) => state.posts.page);
    const pageSize = useSelector((state: RootState) => state.posts.pageSize);
    const more = useSelector((state: RootState) => state.posts.more);
    const { t, isMobile } = useAuth();

    const handleFetchMoreItem = () => {
        dispatch(
            fetchPostsByCategoryTypeAsync({
                categoryType: "ENTERPRISE",
                page: page,
                pageSize: 18,
                more: true,
            }),
        );
    };

    useEffect(() => {
        dispatch(
            fetchPostsByCategoryTypeAsync({
                categoryType: "ENTERPRISE",
                page: 0,
                pageSize: 18,
                more: false,
            }),
        );
    }, [category.categoryId, categoryChild, dispatch]);

    if (!more && posts.length == 0) {
        return (
            <div className="w-full max-w-[1192px] mt-20">
                <EmptyData text="Không có bài post nào" />
            </div>
        );
    }

    return (
        <div className="w-full max-w-[1192px] p-4">
            <h1 className="mt-5 text-center text-[#142A6C] font-merriweather text-3xl leading-[49.5px] font-bold">{category?.label}</h1>
            <h2 className="text-center font-merr-body-1 cinfo px-4 md:px-20 lg:px-60 pb-4 md:pb-8">{category?.description}</h2>
            <section className="container mx-auto py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts?.slice(0, 6)?.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                </div>
            </section>
            {/* <section
                className={`relative container mx-auto text-center py-8 flex-center w-full bg-blue-50  ${
                    isMobile ? "px-[24px] h-[220px]" : "px-[110px] h-[230px]"
                }`}
                style={{
                    borderRadius: "16px",
                }}
            >
                <div className="font-merr-slice text-blue-900">{t("thaonk.enterprise_intro")}</div>
                <div
                    className="absolute inset-0 bg-[url('/assets/images/destination-info.png')] bg-cover bg-center opacity-10"
                    style={{
                        zIndex: -1,
                    }}
                ></div>
            </section> */}
            <section className="container mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts?.slice(6, 12)?.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                </div>
            </section>
            <section
                className={`relative container mx-auto flex-col gap-4 text-center py-8 flex-center w-full bg-blue-50 ${
                    isMobile ? "px-[24px] h-[220px]" : "px-[260px] h-[230px]"
                }`}
                style={{
                    borderRadius: "16px",
                }}
            >
                <div className="font-merr-slice text-blue-900">{t("thaonk.enterprise_contact")}</div>
                <Button
                    className="bg-[#1A2672] text-white"
                    onClick={() => {
                        window.open("https://www.vietnam.vn/contact-us/", "_blank");
                    }}
                >
                    Contact us
                </Button>
                <div
                    className="absolute inset-0 bg-[url('/assets/images/destination-info.png')] bg-cover bg-center opacity-10"
                    style={{
                        zIndex: -1,
                    }}
                ></div>
            </section>
            <section className="container mx-auto py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-y-10 md:gap-x-3">
                    {posts?.slice(12)?.map((item, index) => {
                        return <PostAuthorSectionCard key={index} post={item} />;
                    })}
                </div>
            </section>
            {more && (
                <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6" onClick={handleFetchMoreItem}>
                    {t("share.seen_more")}
                </Button>
            )}
        </div>
    );
};

export default CategoryInfo;
