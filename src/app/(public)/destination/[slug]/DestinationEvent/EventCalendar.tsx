"use client";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import { Calendar, Flex, theme, Typography } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import dayLocaleData from "dayjs/plugin/localeData";
import { useAppDispatch } from "@/store/store";
import { fetchEventsByDateAsync } from "@/action/eventSlice";
import { IAuthor } from "@/models/author";

dayjs.extend(dayLocaleData);

interface Props {
    destination: IAuthor;
}
const EventCalendar: React.FC<Props> = ({ destination }) => {
    const dispatch = useAppDispatch();
    const [selectedDate, setSelectedDate] = useState(dayjs());
    const { token } = theme.useToken();

    const wrapperStyle: React.CSSProperties = {
        //width: 350,
        border: `1px solid ${token.colorBorderSecondary}`,
        //borderRadius: token.borderRadiusLG,
    };

    useEffect(() => {
        dispatch(
            fetchEventsByDateAsync({
                date: selectedDate.valueOf(),
                page: 0,
                pageSize: 30,
                location: destination.slug,
            }),
        );
    }, [selectedDate]);

    return (
        <div className="shadow-xl p-4 mx-4 mb-[40px] rounded-xl sm:mx-0  sm:w-[345px] sm:h-[300px] sm:overflow-hidden" style={wrapperStyle}>
            <Calendar
                fullscreen={false}
                defaultValue={selectedDate}
                headerRender={({ value, type, onChange, onTypeChange }) => {
                    const year = value.year();
                    const month = value.month();

                    return (
                        <div style={{ padding: 8 }}>
                            <Flex justify="space-between" align="center" style={{ marginBottom: 8 }}>
                                <LeftOutlined
                                    onClick={() => onChange(value.clone().subtract(1, type === "month" ? "month" : "year"))}
                                    style={{ cursor: "pointer" }}
                                />
                                <Typography.Title level={5} style={{ margin: 0 }}>
                                    Tháng {String(month + 1).padStart(2, "0")} {year}
                                </Typography.Title>
                                <RightOutlined
                                    onClick={() => onChange(value.clone().add(1, type === "month" ? "month" : "year"))}
                                    style={{ cursor: "pointer" }}
                                />
                            </Flex>
                        </div>
                    );
                }}
                onSelect={date => {
                    setSelectedDate(date);
                }}
            />
        </div>
    );
};

export default EventCalendar;
