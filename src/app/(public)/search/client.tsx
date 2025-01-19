"use client";

import React, { useEffect } from "react";
import { SearchBar } from "@/components/common/search-bar";
import { Col, Row, Select } from "antd";
import SearchResult from "./SearchResult";
import { useAuth } from "@/providers/auth";
import { changeSearch, fetchPostBySearchText, SearchPostState } from "@/action/postSlice";
import { RootState, useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";

const timeFilterOptions = [
    { value: "", label: "Tất cả" },
    { value: "oneday", label: "1 ngày qua" },
    { value: "oneweek", label: "1 tuần qua" },
    { value: "onemonth", label: "1 tháng qua" },
    { value: "oneyear", label: "1 năm qua" },
];

const categoryFilterOptions = [
    { value: "", label: "Tất cả" },
    { value: "event", label: "Event" },
    { value: "political", label: "Political Activities" },
    { value: "news", label: "News" },
    { value: "destinations", label: "Destinations" },
];

const articleTypeFilterOptions = [
    { value: "", label: "Tất cả" },
    { value: "article", label: "Bài viết" },
    { value: "photo", label: "Ảnh" },
    { value: "video", label: "Video" },
    { value: "event", label: "Sự kiện" },
];

const ClientCommopment = () => {
    const dispatch = useAppDispatch();
    const search = useSelector((state: RootState) => state.posts.search);
    const status = useSelector((state: RootState) => state.posts.status);
    const searchParams = useSearchParams();
    const text = decodeURIComponent(searchParams.get("text") || "").trim();

    const { statusUser, profile } = useAuth();

    useEffect(() => {
        if (statusUser == "init" || statusUser == "loading") {
            return;
        }

        const textCurrent = decodeURIComponent(searchParams.get("text") || "").trim();

        // Kiểm tra và cập nhật param "date"
        if (textCurrent) {
            dispatch(
                fetchPostBySearchText({
                    search: {
                        text: textCurrent,
                        category: "",
                        type: "",
                        time: "",
                    },
                    page: 0,
                    pageSize: 10,
                    more: false,
                }),
            );
        } else {
            dispatch(
                changeSearch({
                    text: "",
                    category: "",
                    type: "",
                    time: "",
                }),
            );
        }
    }, [statusUser, searchParams, dispatch]);
    const loading = status == "init" || status == "loading";

    const handleSearch = (searchNew: SearchPostState) => {
        if (loading) {
            return;
        }
        if (searchNew.text == null || !searchNew.text) {
            dispatch(changeSearch(search));
        } else {
            dispatch(fetchPostBySearchText({ search: searchNew, page: 0, pageSize: 10, more: false }));
        }
    };

    return (
        <div className="w-full flex-center">
            <div className="w-full mx-4 max-w-[760px] mt-6">
                <h1 className="flex flex-col items-start text-blue-900 font-merr-slice">Tìm kiếm</h1>
                <SearchBar
                    placeHolder="Tìm kiếm nội dung..."
                    defaultValue={text}
                    searchBarWidth="w-full"
                    onSearchClick={text => handleSearch({ ...search, text: text })}
                />

                <Row gutter={[16, 16]} justify="space-between" className="mt-4">
                    <Col xs={24} sm={8} md={8} lg={8} xl={8}>
                        <label className="block mb-1 font-inter-menu text-gray-500">Thời gian</label>
                        <Select
                            value={search.time}
                            onChange={e => handleSearch({ ...search, time: e })}
                            size="large"
                            style={{ width: "100%" }}
                            options={timeFilterOptions}
                        />
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8} xl={8}>
                        <label className="block mb-1 font-inter-menu text-gray-500">Chuyên mục</label>

                        <Select
                            value={search.category}
                            onChange={e => handleSearch({ ...search, category: e })}
                            size="large"
                            style={{ width: "100%" }}
                            options={categoryFilterOptions}
                        />
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8} xl={8}>
                        <label className="block mb-1 font-inter-menu text-gray-500">Dạng bài</label>
                        <Select
                            value={search.type}
                            onChange={e => handleSearch({ ...search, type: e })}
                            size="large"
                            style={{ width: "100%" }}
                            options={articleTypeFilterOptions}
                        />
                    </Col>
                </Row>

                {/* {searchTriggered && <SearchResult />} */}
                <SearchResult />
            </div>
        </div>
    );
};

export default ClientCommopment;
