"use client";

import React, { useEffect, useState } from "react";
import { Button, Calendar, Drawer } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import dayjs from "@/utils/dayutils";
import { RootState, useAppDispatch } from "@/store/store";
import { fetchEventsByDateAsync } from "@/action/eventSlice";
import { useAuth } from "@/providers/auth";
import { useSelector } from "react-redux";

function DateIcon() {
    return (
        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M5.625 2.5V4.375M14.375 2.5V4.375M2.5 15.625V6.25C2.5 5.75272 2.69754 5.27581 3.04917 4.92417C3.4008 4.57254 3.87772 4.375 4.375 4.375H15.625C16.1223 4.375 16.5992 4.57254 16.9508 4.92417C17.3024 5.27581 17.5 5.75272 17.5 6.25V15.625M2.5 15.625C2.5 16.1223 2.69754 16.5992 3.04917 16.9508C3.4008 17.3025 3.87772 17.5 4.375 17.5H15.625C16.1223 17.5 16.5992 17.3025 16.9508 16.9508C17.3024 16.5992 17.5 16.1223 17.5 15.625M2.5 15.625V9.375C2.5 8.87772 2.69754 8.40081 3.04917 8.04917C3.4008 7.69754 3.87772 7.5 4.375 7.5H15.625C16.1223 7.5 16.5992 7.69754 16.9508 8.04917C17.3024 8.40081 17.5 8.87772 17.5 9.375V15.625"
                stroke="#111827"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function RollIcon() {
    return (
        <svg width={21} height={20} viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M3.70605 3.33334V7.50001H4.19065M16.9878 9.16668C16.5777 5.87808 13.7724 3.33334 10.3727 3.33334C7.5749 3.33334 5.17963 5.05682 4.19065 7.50001M4.19065 7.50001H7.87271M17.0394 16.6667V12.5H16.5548M16.5548 12.5C15.5658 14.9432 13.1705 16.6667 10.3727 16.6667C6.97303 16.6667 4.16771 14.1219 3.75763 10.8333M16.5548 12.5H12.8727"
                stroke="#111827"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default function DatePickerDrawer({}) {
    const dispatch = useAppDispatch();
    const [disable, setDisable] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const [selectedDate, setSelectedDate] = useState(dayjs()); // Ngày được chọn (mặc định là hôm nay)
    const location = useSelector((state: RootState) => state.events.location);
    const { t } = useAuth();
    const handleThisWeek = () => {
        const today = dayjs();
        setSelectedDate(today);
    };

    // Xử lý nút "Tuần tới"
    const handleNextWeek = () => {
        const nextWeek = selectedDate.add(7, "day");
        setSelectedDate(nextWeek);
    };

    // Xử lý nút "Đặt lại"
    const handleReset = () => {
        setSelectedDate(dayjs());
    };
    const handleShowEvents = () => {
        setDisable(true);
        // const currentUrl = new URL(window.location.href); // Lấy URL hiện tại
        // const formattedDate = selectedDate.format("YYYY-MM-DD"); // Format ngày

        // // Kiểm tra và cập nhật param "date"
        // currentUrl.searchParams.set("date", formattedDate);

        // window.open(currentUrl.toString(), "_self");

        dispatch(fetchEventsByDateAsync({ date: selectedDate.valueOf(), page: 0, pageSize: 10, location: location })).then(() => {
            setDisable(false);
            setOpen(false);
        });
    };

    const onDateChange = (date: any) => {
        setSelectedDate(date);
    };

    return (
        <React.Fragment>
            <Button className="font-inter-menu text-gray-900" size="large" style={{ color: "text-gray-900" }} type="default" onClick={() => setOpen(true)}>
                <DateIcon /> {t("thaonk.choose_date")}
            </Button>
            <Drawer
                title=""
                placement="right"
                closeIcon={<CloseOutlined />}
                styles={{
                    header: {
                        display: "flex",
                        justifyContent: "flex-end",
                        borderBottom: "none", // Loại bỏ đường gạch ngang
                    },
                }}
                onClose={() => setOpen(false)}
                open={open}
            >
                <div style={{}}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                        <Button onClick={handleThisWeek}>{t("thaonk.this_week")}</Button>
                        <Button onClick={handleNextWeek}>{t("thaonk.next_week")}</Button>
                    </div>
                    <Calendar fullscreen={false} value={selectedDate} onSelect={onDateChange} />
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
                        <Button icon={<RollIcon />} onClick={handleReset}>
                            {t("thaonk.reset")}
                        </Button>
                        <Button type="primary" loading={disable} onClick={handleShowEvents}>
                            {t("thaonk.dis_10ev")}
                        </Button>
                    </div>
                </div>
            </Drawer>
        </React.Fragment>
    );
}
