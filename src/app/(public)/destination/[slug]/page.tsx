import { getMetaSeo } from "@/utils/metaseo-utils";
import { LayoutMain } from "../../layout";
import { getCategoryBySlug } from "@/modules/categories/get-category";
import { notFound } from "next/navigation";
import ClientCommopment from "./client";
import { getDestinationBySlug } from "@/modules/destination/get-destination";
import HeroSection from "../HeroSection/HeroSection";
import { getSubmissions } from "@/modules/hpvn/get-hpvn";
import { getLinkByLang, getLinkVietnamPage } from "@/utils/url-utils";
import { getLang } from "@/utils/vlang";
import LDJson from "./lgjson";
import { Category } from "@mui/icons-material";
import BannerSlider from "./BannerSlider";
import DestinationDetail from "./client";
import EconomicIndicators from "./EconomicIndicators";
import InfoDetail from "./DestinationInfo";
import DestinationInfo from "./DestinationInfo";
import DestinationEvent from "./DestinationEvent";
import DestinationNew from "./DestinationNew";

export async function generateMetadata({ params: { slug = "" } }: { params: { slug: string } }) {
    if (!slug) {
        return getMetaSeo();
    }
    const destination = await getDestinationBySlug(slug);
    const vlang = getLang();

    if (!destination) {
        return getMetaSeo();
    }

    const metaSeo = getMetaSeo(
        {
            title: destination?.destination?.displayName || destination?.category?.label,
            description: destination?.destination?.displayName || destination?.category?.description,
            image: destination?.destination?.avatar || destination?.destination?.avatarUrl || destination?.category?.thumbUrl,
            url: getLinkByLang("destination/" + slug, vlang),
            type: "website",
        },
        destination?.destination?.meta || destination?.category?.meta,
    );

    return {
        ...metaSeo,
    };
}

export default async function Page({ params: { slug = "" } }: { params: any }) {
    const destination = await getDestinationBySlug(slug);
    const category = await getCategoryBySlug(slug);
    const catets = await getCategoryBySlug("thoi-su-dia-phuong");
    const catekt = await getCategoryBySlug("kinh-te-dia-phuong");
    const catedl = await getCategoryBySlug("du-lich-dia-phuong");
    const catevh = await getCategoryBySlug("van-hoa-dia-phuong");
    const catesp = await getCategoryBySlug("san-pham-dia-phuong");

    if (!destination) {
        return notFound();
    }

    // search: ISubmissionSearch, page: number, pageSize: number
    let submissions = await getSubmissions(
        {
            sort: "day",
            location: destination.destination?.slug,
            order: "asc",
            type: "PHOTO",
            home: 1,
            eventId: "b947611fcc2f41d28c6770428aae4c67",
            text: "",
        },
        0,
        6,
    );
    if (!submissions || submissions.length === 0) {
        submissions = await getSubmissions(
            {
                sort: "day",
                location: destination.destination?.slug,
                order: "asc",
                type: "PHOTO",
                home: 1,
                eventId: "9de21a8a328d41dda9db54415ebee696",
                text: "",
            },
            0,
            6,
        );
    }

    return (
        <LayoutMain pageSidebar={category?.setting?.sidebar}>
            <BannerSlider data={submissions} />
            <EconomicIndicators destination={destination.destination} />
            <LDJson destination={destination.destination} />
            <div className="w-full flex-center">
                <div className="w-full max-w-[1192px]">
                    <DestinationInfo destination={destination.destination} />
                    <DestinationEvent destination={destination.destination} />
                    <DestinationNew category={catets} destination={destination.category} />
                    <DestinationNew category={catekt} destination={destination.category} />
                    <DestinationNew category={catevh} destination={destination.category} />
                    <DestinationNew category={catedl} destination={destination.category} />
                    <DestinationNew category={catesp} destination={destination.category} />
                </div>
            </div>
        </LayoutMain>
    );
}
