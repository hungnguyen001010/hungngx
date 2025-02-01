import { Flex } from "antd";
import DatePickerDrawer from "./DatePickerDrawer";

const HeaderSection = () => {
    return (
        <Flex justify="space-between" className="w-full">
            <div className="font-merr-slice text-[#142A6C]">Events</div>
            <DatePickerDrawer />
        </Flex>
    );
};

export default HeaderSection;
