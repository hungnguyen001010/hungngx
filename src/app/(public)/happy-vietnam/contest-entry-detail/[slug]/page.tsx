import { notFound } from "next/navigation";
import { getMetaSeo } from "@/utils/metaseo-utils";
import LayoutHappy from "../../layout-happy";
import ContestEntryDetail from "./ContestEntryDetail";
import RelatedSubmissions from "./relate";
import { getLinkSubmissionDetailServer, getS3URL } from "@/utils/url-utils";
import { getSubmissionBySlug } from "@/modules/hpvn/get-hpvn";
import { getLang } from "@/utils/vlang";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const submission = await getSubmissionBySlug(slug, false);
    const vlang = getLang();

    if (!submission) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo({
        title: "Tác phẩm " + submission.title + " - " + submission?.event?.description + " - Vietnam.vn",
        description: submission.title,
        url: getLinkSubmissionDetailServer(slug, vlang),
        image: getS3URL(submission?.data?.resources?.[0]?.thumpId, "500x261"),
    });

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    if (!slug) {
        return notFound();
    }

    const submission = await getSubmissionBySlug(slug, true);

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
