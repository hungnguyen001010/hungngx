"use client";

import React, { useEffect, useState } from "react";
import { Input, Select, Button, Radio, SelectProps } from "antd";
import { SearchOutlined, FilterOutlined, CheckOutlined, ArrowUpOutlined } from "@ant-design/icons";
import PostPage from "../_components/LatestNews/PostPageNews";
import { BarsArrowDownIcon, BarsArrowUpIcon } from "@heroicons/react/24/outline";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { fetchSubmissionsAsync, initSearchSubmissions, reSetSubmissions } from "@/action/happySlice";
import LoadingData from "@/components/LoadingData";
import { LOCATION_OPTIONS } from "@/common/options";
import EmptyData from "@/components/EmptyData";
import { useAuth } from "@/providers/auth";
import { IHpvnEvent } from "@/models/hpvn";
import { getLangClient } from "@/utils/vlang-client";

const { Option } = Select;

const filterGroupOptions = [
    {
        label: "Sắp xếp",
        options: [
            // { label: "Feature", value: "feature", icon: "" },
            { label: "Random", value: "random", icon: "" },
            { label: "Ngày", value: "day", icon: "" },
            { label: "Lượt xem", value: "view", icon: "" },
            { label: "Lượt vote", value: "vote", icon: "" },
            { label: "Lượt share", value: "shareLink", icon: "" },
            { label: "Title", value: "title", icon: "" },
        ],
    },
    {
        label: "Thứ tự",
        options: [
            { label: "Tăng dần", value: "asc", icon: <BarsArrowUpIcon style={{ width: "16px", display: "inline" }} /> },
            { label: "Giảm dần", value: "desc", icon: <BarsArrowDownIcon style={{ width: "16px", display: "inline" }} /> },
        ],
    },
];
const VoteSubmission = ({ happyEvent, profileId }: { happyEvent: IHpvnEvent; profileId: number }) => {
    const dispatch = useAppDispatch();
    const submissions = useSelector((state: RootState) => state.happy.submissions);
    const page = useSelector((state: RootState) => state.happy.page);
    const pageSize = useSelector((state: RootState) => state.happy.pageSize);
    const more = useSelector((state: RootState) => state.happy.more);
    const search = useSelector((state: RootState) => state.happy.search);
    const status = useSelector((state: RootState) => state.happy.status);
    const { t } = useAuth();
    const loading = status == "init" || status == "loading";

    const handleFetchMoreItem = () => {
        dispatch(fetchSubmissionsAsync({ search: { ...search, eventId: happyEvent.eventId, authorId: profileId }, page: page, pageSize, more: true }));
    };

    if (!loading && !submissions) {
        return (
            <div className="w-full h-[200px]">
                <EmptyData text={"Không có bài dự thi nào"} />
            </div>
        );
    }

    return (
        <React.Fragment>
            {submissions.map((submission, idx) => {
                return (
                    <PostPage key={submission.submissionId} contentClassName="p-4 happy-vote-content m-auto" submission={submission} mySub={true}></PostPage>
                );
            })}
            {loading && (
                <div className="w-full h-[200px]">
                    <LoadingData />
                </div>
            )}
            {!loading && more && (
                <Button color="primary" variant="filled" className="px-4 py-2 rounded-md flex mx-auto justify-center mb-6" onClick={handleFetchMoreItem}>
                    {t("share.seen_more")}
                </Button>
            )}
        </React.Fragment>
    );
};

const ClientCommopment = ({ happyEvent }: { happyEvent: IHpvnEvent }) => {
    const dispatch = useAppDispatch();
    const pageSize = useSelector((state: RootState) => state.happy.pageSize);
    const search = useSelector((state: RootState) => state.happy.search);
    const searchStatus = useSelector((state: RootState) => state.happy.searchStatus);
    const [text, setText] = useState<string>("");
    const { statusUser, t, profile, useActionPermisson, isMobile, lang } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }
        if (profile && profile.displayName) {
            if (searchStatus == "init") {
                dispatch(initSearchSubmissions({ ...search, sort: "day", eventId: "", authorId: profile.userId + "" }));
            } else {
                dispatch(fetchSubmissionsAsync({ search: { ...search, eventId: "", authorId: profile.userId + "" }, page: 0, pageSize: 6, more: false }));
            }
        }
    }, [statusUser, search, searchStatus, profile, dispatch, lang]);

    const handleFindText = () => {
        dispatch(reSetSubmissions({ ...search, text: text }));
    };

    const handleChange = value => {
        // Dữ liệu nhóm (có thể là 'sort' hoặc 'order')
        if (value.length < 3) {
            return;
        }
        if (value[2] == "asc" || value[2] == "desc") {
            dispatch(reSetSubmissions({ ...search, order: value[2] }));
        } else {
            dispatch(reSetSubmissions({ ...search, sort: value[2] }));
        }
    };

    if (statusUser == "init" || statusUser == "loading") {
        return (
            <div className="w-full h-[400px]">
                <LoadingData />
            </div>
        );
    }
    if (!profile || !profile.displayName) {
        useActionPermisson("", () => {});
        return;
    }

    return (
        <div className="w-full">
            <div className="text-center m-auto w-full max-w-[792px]">
                <div className="p-4 w-full flex-col flex gap-4">
                    <div className="flex justify-center items-center h-10 gap-2">
                        <div className="w-full flex justify-center items-center">
                            <Select
                                showSearch
                                defaultValue=""
                                className="flex grid-rows-1 h-10"
                                dropdownStyle={{ minWidth: "200px" }}
                                value={search.location}
                                onChange={e => dispatch(reSetSubmissions({ ...search, location: e }))}
                                labelRender={({ label, value }) => (value ? label : <span>{t("thaonk.province")}</span>)}
                                optionFilterProp="children"
                                filterOption={(input, option) => (option?.children as unknown as string).toLowerCase().includes(input.toLowerCase())}
                                menuItemSelectedIcon={<CheckOutlined />}
                            >
                                {LOCATION_OPTIONS.map(option => (
                                    <Option key={option.value} value={option.value}>
                                        {option.label}
                                    </Option>
                                ))}
                            </Select>
                            <Input
                                placeholder={t("hpvn.search")}
                                value={text}
                                onChange={e => setText(e.target.value)}
                                className="flex grid-rows-8 h-10"
                                onPressEnter={handleFindText}
                                suffix={<Button icon={<SearchOutlined className="text-white" onClick={handleFindText} />} className="bg-[#2563EB]" />}
                            />
                        </div>
                        <Select
                            className="h-10"
                            dropdownStyle={{ minWidth: "200px" }}
                            suffixIcon={null}
                            value={[search.sort, search.order]}
                            onChange={handleChange}
                            maxTagCount={0} // Chỉ hiển thị một nhãn
                            tagRender={() => (
                                <div
                                    className="flex-items-center w-[20px] md:w-[110px] h-[40px] mt-[-2px] finter-body-1"
                                    style={{
                                        justifyContent: "space-evenly",
                                    }}
                                >
                                    <FilterOutlined />
                                    {!isMobile && <span>{t("share.sort")}</span>}
                                </div>
                            )} // Ghi đè label thành "Sắp xếp"
                            dropdownRender={menu => <React.Fragment>{menu}</React.Fragment>}
                            allowClear={false}
                            mode="multiple"
                            showSearch={false}
                            menuItemSelectedIcon={<CheckOutlined />}
                        >
                            {filterGroupOptions.map(group => (
                                <Select.OptGroup key={group.label} label={group.label}>
                                    {group.options.map(option => (
                                        <Option key={group.label + " - " + option.value} value={option.value} className="flex items-center">
                                            {option.icon && <span className="mr-2">{option.icon}</span>}
                                            {option.label}
                                        </Option>
                                    ))}
                                </Select.OptGroup>
                            ))}
                        </Select>
                    </div>
                    <Radio.Group value={search.type} buttonStyle="solid">
                        <Radio.Button onChange={() => dispatch(reSetSubmissions({ ...search, type: "PHOTO" }))} value="PHOTO">
                            {t("share.photo")}
                        </Radio.Button>
                        <Radio.Button onChange={() => dispatch(reSetSubmissions({ ...search, type: "PHOTO_ALBUM" }))} value="PHOTO_ALBUM">
                            {t("share.photo_album")}
                        </Radio.Button>
                        <Radio.Button onChange={() => dispatch(reSetSubmissions({ ...search, type: "VIDEO" }))} value="VIDEO">
                            Video
                        </Radio.Button>
                    </Radio.Group>
                </div>
            </div>
            <VoteSubmission happyEvent={happyEvent} profileId={profile?.userId} />
        </div>
    );
};

export default ClientCommopment;
