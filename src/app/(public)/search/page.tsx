import { LayoutMain } from "@/app/(public)/layout";
import { SearchBar } from "@/components/common/search-bar";
import { Col, Row, Select } from "antd";
import SearchResult from "./SearchResult";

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

export default async function Page() {
    // const [searchTriggered, setSearchTriggered] = useState(false);

    // const handleSearchClick = () => {
    //     setSearchTriggered(!searchTriggered);
    // };

    return (
        <LayoutMain hero={false}>
            <div className="container mx-auto p-4">
                <h1 className="flex flex-col items-start text-primary text-3xl font-bold">Tìm kiếm</h1>
                <SearchBar
                    placeHolder="Tìm kiếm nội dung..."
                    searchBarWidth="w-full"
                    // onSearchClick={handleSearchClick}
                />

                <Row gutter={[16, 16]} justify="space-between" className="mt-4">
                    <Col xs={24} sm={8} md={8} lg={8} xl={8}>
                        <label className="block text-sm font-medium text-gray-700">Thời gian</label>
                        <Select defaultValue="" size="large" style={{ width: "100%" }} options={timeFilterOptions} />
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8} xl={8}>
                        <label className="block text-sm font-medium text-gray-700">Chuyên mục</label>

                        <Select defaultValue="" size="large" style={{ width: "100%" }} options={categoryFilterOptions} />
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8} xl={8}>
                        <label className="block text-sm font-medium text-gray-700">Dạng bài</label>
                        <Select defaultValue="" size="large" style={{ width: "100%" }} options={articleTypeFilterOptions} />
                    </Col>
                </Row>

                {/* {searchTriggered && <SearchResult />} */}
                <SearchResult />
            </div>
        </LayoutMain>
    );
}
