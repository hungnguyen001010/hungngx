"use client";

import React, { useEffect, useState } from "react";
import { IPostDetail } from "@/models/post";
import ActionBar from "../_components/ActionBar";
import TagSection from "./TagSection";
import PostComment from "@/components/PostComment/PostComment";
import ImageGallery from "@/components/ImageGallery/ImageGallery";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useAuth } from "@/providers/auth";
import { getPostAsync } from "@/action/postDetailSlice";
import { MAP_WEB_DOMAIN } from "@/common/constant";

const ContentPost = ({ postDetail }: { postDetail: IPostDetail }) => {
    const records = useSelector((state: RootState) => state.comment.records);
    const commentCount = records[postDetail?.id]?.commentCounter || postDetail.commentCounter || 0;

    const hashtag = postDetail.tags?.map(e => e.label);

    // const postDetail = await getPostBySlug(slug);
    const dispatch = useAppDispatch();

    const { statusUser, profile, useActionPermisson, getLink } = useAuth();

    const link = getLink(MAP_WEB_DOMAIN.POST, postDetail?.slug, "_blank");

    const [images, setImages] = useState<string[]>([]);
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        dispatch(getPostAsync({ slug: postDetail.id }));
    }, [statusUser, dispatch, postDetail]);

    // extract image URLs from post content HTML
    useEffect(() => {
        const content = postDetail?.layout?.content || "";
        try {
            const matches = Array.from(content.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/g));
            const urls = matches.map(m => m[1]);
            setImages(urls);
            console.log("Images", urls);
        } catch (e) {
            setImages([]);
        }
    }, [postDetail]);

    // delegated click handler on editor to reliably open gallery for any image
    useEffect(() => {
        const editor = document.querySelector(".ql-editor");
        if (!editor) return;

        const handleClick = (ev: MouseEvent) => {
            const target = ev.target as HTMLElement | null;
            if (!target) return;
            const img = target.closest("img") as HTMLImageElement | null;
            if (!img) return;

            // find index by matching src; fallback to first image
            let idx = images.findIndex(s => s === img.src || img.src.endsWith(s) || s.endsWith(img.src));
            if (idx < 0) {
                const domImgs = Array.from(editor.querySelectorAll("img")) as HTMLImageElement[];
                idx = domImgs.findIndex(d => d === img);
            }
            setCurrentIndex(idx >= 0 ? idx : 0);
            setGalleryOpen(true);
        };

        editor.addEventListener("click", handleClick);

        // make images show pointer cursor for affordance
        const imgs = Array.from(editor.querySelectorAll("img")) as HTMLImageElement[];
        imgs.forEach(i => (i.style.cursor = "pointer"));

        return () => {
            editor.removeEventListener("click", handleClick);
        };
    }, [images, postDetail]);

    return (
        <div className="flex flex-col gap-4 font-merr-body-3">
            <hr className="" />
            dfsdf
            <ActionBar fetchData={true} postId={postDetail?.id} type="POST" link={link} comment={commentCount} hashtag={hashtag}></ActionBar>
            <div className="container post-detail-body">
                <div
                    className={`ql-editor text-content content-auth-${postDetail?.author?.slug}`}
                    dangerouslySetInnerHTML={{
                        __html: (() => {
                            let html = postDetail?.layout?.content || "";
                            html = html
                                .replaceAll("https://www.vietnam.vn/wp-content/", "https://cdn.vietnam.vn/wp-content/")
                                .replace(/\[ad_\d+\]/g, "")
                                .replace(/\[videopack id=".*?"](.+?)\[\/videopack]/g, (match, videoUrl) => {
                                    return `<video src="${videoUrl.trim()}" controls></video>`;
                                });

                            // ensure images show pointer cursor: add inline style when missing, append when style exists
                            html = html.replace(/<img(?![^>]*style=)/g, '<img style="cursor:pointer"');
                            html = html.replace(/<img([^>]*style=["'])([^"']*)(["'][^>]*>)/g, (m, p1, p2, p3) => {
                                if (/cursor\s*:/i.test(p2)) return m;
                                return `<img${p1}${p2};cursor:pointer${p3}`;
                            });

                            return html;
                        })(),
                    }}
                ></div>
            </div>
            <ActionBar postId={postDetail?.id} type="POST" link={link} comment={commentCount} hashtag={hashtag}></ActionBar>
            <hr className="" />
            <TagSection detailPost={postDetail} />
            <ImageGallery
                visible={galleryOpen}
                images={images}
                currentIndex={currentIndex}
                setCurrentIndex={setCurrentIndex}
                onClose={() => setGalleryOpen(false)}
            />
            <PostComment
                showTop={true}
                postId={postDetail?.id}
                type={"POST"}
                commentName={"comment-post"}
                commentCounter={postDetail.commentCounter}
                totalCommentCounter={postDetail.totalCommentCounter}
            ></PostComment>
        </div>
    );
};

export default ContentPost;
