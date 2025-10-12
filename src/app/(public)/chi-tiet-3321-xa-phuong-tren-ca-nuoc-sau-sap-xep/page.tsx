import { getCategoryBySlug, getCategoryChildByParentId } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import { LayoutMain } from "../layout";
import { getMetaSeo } from "@/utils/metaseo-utils";
import { getLinkByLang, getLinkVietnamPage, getS3URL } from "@/utils/url-utils";
import { getPageSEO } from "@/modules/globals/get-setting";
import { IMenuSidebar } from "@/models/types";
import { MAP_WEB_DOMAIN, META_DATA } from "@/common/constant";
import { getPageBySlug } from "@/modules/pages/get-page";
import LDJson from "./lgjson";
import { getLang } from "@/utils/vlang";
import { getPostByCategories, getPostByCategory, getPostByCategoryAndChild, getPostBySlug, getPostSessionByPostId } from "@/modules/pages/get-post";
import ContentPost from "./ContentPost";
import HeroPost from "./HeroPost";
import CommentPost from "./CommentPost";
import HeroSection from "@/layouts/original/components/HeroSection/HeroSection";
import { getSubmissions } from "@/modules/hpvn/get-hpvn";
import Multimedia from "@/layouts/HomeLayout/components/Multimedia";
import HappyVietNameSection from "@/layouts/HomeLayout/components/HappyVietNam";
import HomeVideoGallery from "@/layouts/HomeLayout/components/HomeVideoGallery";
import NewsSectionHome from "@/layouts/original/components/NewsSectionHome";
import { getDateSEO } from "@/utils/dayutils";
import { promiseResultArray, promiseResultOject } from "@/utils/promise-utils";

export async function generateMetadata({ searchParams: { isPreview = "" } }: { searchParams: { [key: string]: string } }) {
    const slug = "chi-tiet-3321-xa-phuong-tren-ca-nuoc-sau-sap-xep";

    const postDetail = await getPostBySlug(slug, isPreview, true);

    if (!postDetail) {
        return notFound();
    }

    const vlang = getLang();

    if (!postDetail) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: postDetail.title,
            description: postDetail?.description,
            image: postDetail?.thumbUrl,
            url: getLinkByLang(slug, vlang),
            keywords: postDetail?.tags?.map(e => e.label).join(","),
            type: "article",
            other: {
                "article:published_time": getDateSEO(postDetail?.tsPublished),
                "article:modified_time": getDateSEO(postDetail?.tsUpdated),
                "article:publisher": "https://www.facebook.com/congthongtinvietnam",
            },
            ...postDetail?.categories?.map(e => {
                return { "article:section": e.label };
            })?.[0],
        },
        postDetail?.meta,
        {
            authors: {
                name: postDetail.tsUpdated != postDetail.tsCreated ? META_DATA.siteName : postDetail?.author?.displayName,
            },
        },
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ searchParams: { isPreview = "" } }: { searchParams: { [key: string]: string } }) {
    const postDetail = await getPostBySlug("chi-tiet-3321-xa-phuong-tren-ca-nuoc-sau-sap-xep", isPreview, true);

    if (!postDetail) {
        return notFound();
    }

    const searchHPVN = {
        eventId: "b947611fcc2f41d28c6770428aae4c67",
        type: "PHOTO",
        reason: "post-1",
        sort: "random",
        order: "desc",
        text: "",
        home: 1,
        random: new Date().getTime() / 300000,
        location: "",
    };

    const [
        postSessionRes,
        postHerosRes,
        postImgRes,
        postsVideoRes,
        submissionRes,
        mutilMediaRes,
        diSanRes,
        figureRes,
        enterpriseRes,
        newRes,
        politicalRes,
        destinationRes,
        productRes,
    ] = await Promise.allSettled([
        getPostSessionByPostId(postDetail.id, postDetail.slug, isPreview, ["tag", "category", "author"]),
        getPostByCategories(["55a162cb88a448e896ffe3eee6d2ecdb", "966830a9d2ea440d8c6946d1e1b08c20", "0599256757e84a2b9506a0d7367f24a2"], 6),
        getPostByCategory("55a162cb88a448e896ffe3eee6d2ecdb", 6),
        getPostByCategory("7d11554a79a34e10a4fa77bb2bdc7204", 4),
        getSubmissions(searchHPVN, 0, 48),
        getPostByCategoryAndChild("0599256757e84a2b9506a0d7367f24a2", 6, 1, 0, 1), // mutil-media
        getPostByCategoryAndChild("603be883309d42d7864caec1dce82806", 30, 1, 0), // di-san
        getPostByCategoryAndChild("301f71262c72446aa4b29878e421ab4b", 30, 1, 0), // figure
        getPostByCategoryAndChild("eed54b2d4bf9474b8005b2e29f43f3be", 30, 2, 0), // enterprise
        getPostByCategoryAndChild("a3fbc08eae814f6bab4ddc7937e226c8", 30, 0, 1), // news
        getPostByCategoryAndChild("19c829e9f67041babe118e5dee0a0a36", 30, 1, 0), // political-activities
        getPostByCategoryAndChild("8f5303a8073b467786b98979a699e512", 30, 1, 0), // destination
        getPostByCategoryAndChild("0d72efe7b35140c68f9e6014e481b4e1", 30, 1, 0), // product
    ]);

    const postSessions = promiseResultOject(postSessionRes);

    const postHeros = promiseResultArray(postHerosRes, true);

    const postImg = promiseResultArray(postImgRes, true);

    const postsVideo = promiseResultArray(postsVideoRes);

    const submissions = promiseResultArray(submissionRes, true, 4);

    const postMutilMedia = promiseResultOject(mutilMediaRes)?.listNewsPage || [];

    const postDiSan = promiseResultOject(diSanRes);
    const postFigure = promiseResultOject(figureRes);
    const postEnterprise = promiseResultOject(enterpriseRes);
    const postNews = promiseResultOject(newRes);
    const postPolitical = promiseResultOject(politicalRes);
    const postDestination = promiseResultOject(destinationRes);
    const postProduct = promiseResultOject(productRes);

    return (
        <LayoutMain sidebar={false}>
            <LDJson postDetail={postDetail} />
            <div
                style={{
                    minHeight: "900px",
                }}
            >
                <div className="w-full flex-center">
                    <HeroPost postDetail={postDetail} />
                </div>
                <div className="w-full flex-center">
                    <ContentPost postDetail={postDetail} />
                </div>
                <div className="w-full flex-center">
                    <CommentPost postDetail={postDetail} />
                </div>
            </div>
            <div className="w-full">
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postHeros} lazy={true} />
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        {/* <CarouselEvent events={events} /> */}
                        {postSessions?.tag?.length > 0 && <NewsSectionHome posts={postSessions?.tag} type="tag" customName="new.same_tag" />}
                        {postSessions?.category?.length > 0 && (
                            <NewsSectionHome posts={postSessions?.category} type="category" customName="new.same_category" />
                        )}
                        <HomeVideoGallery postsVideo={postsVideo}></HomeVideoGallery>
                        {postSessions?.author?.length > 0 && <NewsSectionHome posts={postSessions?.author} type="author" customName="new.same_author" />}
                    </div>
                </div>
                <div className="min-h-hero w-full max-h-hero d-flex">
                    <HeroSection posts={postImg} lazy={true} />
                </div>
                <div className="w-full flex-center flex-col gap-12">
                    <div className="w-full session-width">
                        <NewsSectionHome type="page" categoryInfo={postDiSan?.category} posts={postDiSan?.listNewsPage || []} />
                        <NewsSectionHome type="page" categoryInfo={postFigure?.category} posts={postFigure?.listNewsPage || []} />
                        <NewsSectionHome type="page" categoryInfo={postEnterprise?.category} posts={postEnterprise?.listNewsPage || []} />
                    </div>
                    <div className="w-full ">
                        <Multimedia posts={postMutilMedia} />
                    </div>
                    <div className="w-full session-width">
                        <NewsSectionHome type="page" categoryInfo={postNews?.category} posts={postNews?.listNewsPage || []} />
                        <NewsSectionHome type="page" categoryInfo={postPolitical?.category} posts={postPolitical?.listNewsPage || []} />
                        <NewsSectionHome type="page" categoryInfo={postDestination?.category} posts={postDestination?.listNewsPage || []} />
                        <NewsSectionHome type="page" categoryInfo={postProduct?.category} posts={postProduct?.listNewsPage || []} />
                    </div>
                    <div className="w-full ">
                        <HappyVietNameSection submissionsServer={submissions}></HappyVietNameSection>
                    </div>
                </div>
            </div>
        </LayoutMain>
    );
}
