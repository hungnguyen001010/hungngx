"use client";

import { Button, Flex, Input, Select } from "antd";
import DatePickerDrawer from "./DatePickerDrawer";
import { LOCATION_OPTIONS_EVENTS } from "@/common/options";
import { useAuth } from "@/providers/auth";
import { SearchOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchEventsByDateAsync } from "@/action/eventSlice";

const HeaderSection = () => {
    const dispatch = useAppDispatch();
    const { isMobile } = useAuth();
    const date = useSelector((state: RootState) => state.events.date);

    return (
        <div className="w-full flex flex-col gap-6">
            <div className="flex justify-between w-full gap-2">
                <Select
                    placeholder="Tìm kiếm địa danh..."
                    showSearch
                    allowClear
                    style={{ width: isMobile ? "100%" : "240px" }}
                    maxLength={20}
                    suffixIcon
                    // prefix={<SearchOutlined onClick={() => {}} />}
                    onChange={e => {
                        dispatch(fetchEventsByDateAsync({ date: date, page: 0, pageSize: 10, location: e }));
                    }}
                >
                    {LOCATION_OPTIONS_EVENTS.filter(e => e.value != "all").map(e => {
                        return (
                            <Select.Option key={e.value} value={e.value}>
                                {e.label}
                            </Select.Option>
                        );
                    })}
                </Select>
                <DatePickerDrawer />
            </div>
            <div className="font-merr-slice text-[#142A6C]">Events</div>
        </div>
    );
};

export default HeaderSection;
