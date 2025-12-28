import { ISubmission } from "@/models/submission";
import { useAuth } from "@/providers/auth";
import { LuUser } from "react-icons/lu";
import { IoLocationSharp } from "react-icons/io5";
import { getLabelLocation } from "@/common/options";

interface Props {
    data: ISubmission;
}
const AwardTooltip: React.FC<Props> = ({ data }) => {
    const { t } = useAuth();
    return (
        <div className="w-full sm:max-w-[500px]">
            <p className="font-semibold text-xl">{data.title}</p>
            <p>{data.content}</p>
            <div className="flex gap-2 flex-col">
                <div className="flex gap-3 items-center">
                    {/* <p>{t("page.manager_author.key")}:</p> */}
                    <LuUser size={30} color="#149ff5" />
                    <p className="font-semibold m-0">{data.author.displayName}</p>
                </div>
                <div className="flex gap-3 items-center">
                    {/* <p>{t("share.location")}</p> */}
                    <IoLocationSharp size={30} color="#f5141b" />
                    <p className="font-semibold m-0">{getLabelLocation(data.location)}</p>
                </div>
            </div>
        </div>
    );
};
export default AwardTooltip;
