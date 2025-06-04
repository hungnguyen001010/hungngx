import { notFound } from "next/navigation";
import { getMetaSeo } from "@/utils/metaseo-utils";
import LayoutHappy from "../../layout-happy";
import ContestEntryDetail from "./ContestEntryDetail";
import RelatedSubmissions from "./relate";
import { getS3URL } from "@/utils/url-utils";
import { getSubmissionBySlug } from "@/modules/hpvn/get-hpvn";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const submission = await getSubmissionBySlug(slug);

    console.log("sub", submission);

    if (!submission) {
        return getMetaSeo();
    }
    const metaSeo = getMetaSeo({
        title: "Tác phẩm " + submission.title + " - " + "Happy Vietnam 2025 - Vietnam.vn",
        description: submission.title,
        image: getS3URL(submission?.data?.resources?.[0]?.thumpId),
    });

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    if (!slug) {
        return notFound();
    }

    const submission = await getSubmissionBySlug(slug);
    console.log("submission", submission);

    if (!submission) {
        return notFound();
    }

    return (
        <LayoutHappy>
            <ContestEntryDetail submissionServer={submission} />
            <RelatedSubmissions submission={submission} type="author" />
            <RelatedSubmissions submission={submission} type="location" />
            <RelatedSubmissions submission={submission} type="other" />
        </LayoutHappy>
    );
}
