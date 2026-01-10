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

    const { statusUser, getLink } = useAuth();

    const link = getLink(MAP_WEB_DOMAIN.POST, postDetail?.slug, "_blank");

    const [images, setImages] = useState<{ url: string; caption?: string }[]>([]);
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
            // Regex lấy figure chứa img, figcaption hoặc em
            const figureMatches = Array.from(content.matchAll(/<figure[^>]*>[\s\S]*?<img[^>]+src=["']([^"']+)["'][^>]*>[\s\S]*?<\/figure>/g));
            const figures = figureMatches.map(m => {
                const figureHtml = m[0];
                const url = m[1];
                // Nếu có figcaption thì lấy, nếu không thì lấy <em> gần ảnh nhất (sau <img>) trong figure
                let caption = "";
                const figcaptionMatch = figureHtml.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/);
                if (figcaptionMatch && figcaptionMatch[1]) {
                    caption = figcaptionMatch[1].replace(/<[^>]+>/g, "").trim();
                } else {
                    // Tìm <em> gần <img> nhất (sau <img>) trong figure
                    const imgTagMatch = figureHtml.match(/<img[^>]+src=["'][^"']+["'][^>]*>/);
                    let emMatch;
                    if (imgTagMatch) {
                        // Lấy phần sau <img>
                        const afterImg = figureHtml.slice(figureHtml.indexOf(imgTagMatch[0]) + imgTagMatch[0].length);
                        emMatch = afterImg.match(/<em[^>]*>([\s\S]*?)<\/em>/);
                    }
                    if (emMatch && emMatch[1]) {
                        caption = emMatch[1].replace(/<[^>]+>/g, "").trim();
                    }
                }
                return { url, caption };
            });

            // Lấy hình không nằm trong figure
            const imgMatches = Array.from(content.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/g));
            const imgUrls = imgMatches.map(m => m[1]);
            // Loại bỏ hình đã nằm trong figure
            const figureUrls = figures.map(f => f.url);
            // Với mỗi ảnh ngoài figure, tìm <em> gần nhất phía sau nó (nếu có)
            const imgs = imgMatches
                .filter(m => !figureUrls.includes(m[1]))
                .map(m => {
                    const imgTag = m[0];
                    const imgIdx = content.indexOf(imgTag);
                    let caption = "";
                    if (imgIdx !== -1) {
                        const afterImg = content.slice(imgIdx + imgTag.length);
                        const emMatch = afterImg.match(/<em[^>]*>([\s\S]*?)<\/em>/);
                        if (emMatch && emMatch[1]) {
                            caption = emMatch[1].replace(/<[^>]+>/g, "").trim();
                        }
                    }
                    return { url: m[1], caption };
                });

            setImages([...figures, ...imgs]);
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
            let idx = images.findIndex(s => s.url === img.src || img.src.endsWith(s.url) || s.url.endsWith(img.src));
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
