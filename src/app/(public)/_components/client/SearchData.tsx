'use client'

import { ReloadOutlined, SearchOutlined } from "@ant-design/icons"
import { Button, Input, Select, Space } from "antd"

export const SearchData = ({ }) => {
    return (
        <div style={{ display: "flex", gap: "30px" }}>
            <Input addonBefore={<SearchOutlined />} size="large" placeholder="Tìm kiếm nội dung..." />
            <Select
                defaultValue=""
                size="large"
                style={{ width: 300 }}
                options={[
                    { value: '', label: 'Tất cả danh mục' },
                    { value: 'lucy', label: 'Sản phẩm TTĐN' },
                    { value: 'Yiminghe', label: 'Chủ trương, đường lối' },
                    { value: 'Yiminghe2', label: 'Chương trình, đề án, dự án, quy hoạch, kế hoạch' },
                    { value: 'Yiminghe3', label: 'Chính sách, pháp luật' },
                ]}
            />
            <Button icon={<ReloadOutlined />} size="large">Đặt lại</Button>
        </div>
    )
}
