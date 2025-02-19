import { DownloadOutlined, FilePdfOutlined, FileWordOutlined } from "@ant-design/icons";
import { Button, Card, List } from "antd";
import "./SectorDataCard.css";

const data = [
    {
        title: "Số liệu lĩnh vực Thông tin đối ngoại",
        fileSize: "19.9KB",
        type: "doc",
    },
    {
        title: "Giới thiệu chung về TT",
        fileSize: "19.9KB",
        type: "doc",
    },
    {
        title: "Lịch sử hình thành TTBC",
        fileSize: "19.9KB",
        type: "pdf",
    },
];

// Số liệu lĩnh vực
const SectorDataCard = () => {
    const getFileIcon = (type: string) => {
        switch (type) {
            case "pdf":
                return <FilePdfOutlined style={{ color: "red", fontSize: "24px" }} />;
            case "doc":
                return <FileWordOutlined style={{ color: "blue", fontSize: "24px" }} />;
            default:
                return null;
        }
    };

    return (
        <Card title="Số liệu lĩnh vực" bordered={false} className="sector-data-card rounded-[8px] bg-[#EEEEEE]">
            <div className="sector-card-body p-1">
                <List
                    itemLayout="horizontal"
                    dataSource={data}
                    renderItem={item => (
                        <List.Item
                            actions={[<Button type="link" icon={<DownloadOutlined />} href="#" key="download" />]}
                            style={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: "8px",
                                marginBottom: "8px",
                            }}
                        >
                            <List.Item.Meta avatar={getFileIcon(item.type)} title={item.title} description={item.fileSize} />
                        </List.Item>
                    )}
                />
            </div>
        </Card>
    );
};

export default SectorDataCard;
