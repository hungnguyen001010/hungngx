import { FC } from "react";

interface Props {
    title: string;
    subTitle1: string;
    subTitle2: string;
}
const IndicatorItem: FC<Props> = ({ title, subTitle1, subTitle2 }) => {
    return (
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <p className="indicator-title">{title}</p>
            <div className="flex flex-row sm:flex-col gap-2">
                <p className="indicator-subtitle">{subTitle1}</p>
                <p className="indicator-subtitle">{subTitle2}</p>
            </div>
        </div>
    );
};
export default IndicatorItem;
