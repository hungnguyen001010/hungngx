import { MAP_WEB_DOMAIN } from "@/common/constant";
import LinkHref from "@/components/LinkHref";
import { ICategory } from "@/models/category";
import { useAuth } from "@/providers/auth";

interface Props {
    category: ICategory;
    titleBg: string;
}
const TitleCustom = ({ category, titleBg }: Props) => {
<<<<<<< HEAD
    const { getStatic } = useAuth();
    return (
        <h2
            className="font-merr-title mb-4 pl-12 h-10 flex items-center"
=======
    const { getStatic, isMobile } = useAuth();
    return (
        <h2
            className={`font-merr-title mb-4 pl-12 flex items-center ${isMobile ? "h-14" : "h-10"}`}
>>>>>>> 5e99db43c86d021fb11f1cdbaeb03ba53ec68073
            style={{
                backgroundImage: "url('" + getStatic(titleBg) + "')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "left center",
                backgroundSize: "auto 100%",
                minWidth: "300px",
            }}
        >
            <LinkHref className="text-primary " type={MAP_WEB_DOMAIN.CATEGORY} href={category?.slug} target="_self">
                {category?.label}
            </LinkHref>
        </h2>
    );
};

export default TitleCustom;
