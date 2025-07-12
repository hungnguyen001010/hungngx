import * as React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;
export interface GrievanceItem {
    text: string;
}

export interface GrievanceSection {
    title: string;
    content: string[];
    consequences: string[];
}
interface GrievanceSectionProps {
    data: GrievanceSection;
}

export const grievanceData: GrievanceSection = {
    title: "VIII. GIẢI QUYẾT KHIẾU NẠI, TỐ CÁO VÀ XỬ LÝ VI PHẠM",
    content: [
        "Các cá nhân có quyền khiếu nại về kết quả Cuộc thi. Đơn khiếu nại phải ghi rõ họ tên, địa chỉ, lý do khiếu nại và gửi tới Đơn vị tổ chức thực hiện. Đơn vị tổ chức thực hiện có trách nhiệm xem xét và trả lời đơn khiếu nại, báo cáo kết quả giải quyết khiếu nại lên Ban Tổ chức. Không xem xét đơn không có tên, địa chỉ rõ ràng hoặc nặc danh, mạo danh.",
        "Ban Tổ chức sẽ thu hồi giải thưởng, thông báo cơ quan chức năng để giải quyết theo quy định của pháp luật đối với các trường hợp sau:"
    ],
    consequences: [
        "Tác phẩm tham dự vi phạm Luật Báo chí, Luật Xuất bản, Luật Bản quyền, Luật Sở hữu trí tuệ, các quy định pháp luật của Nhà nước có liên quan và Thể lệ Cuộc thi này.",
        "Lợi dụng giải thưởng được trao để thực hiện hành vi vi phạm pháp luật.",
        "Việc thu hồi giải thưởng sẽ được công bố công khai trên các phương tiện thông tin đại chúng.",
        "Nếu là hội viên của Hội Nghệ sĩ Nhiếp ảnh Việt Nam: Ban Tổ chức sẽ hủy toàn bộ tác phẩm tham gia và sẽ không được xét tước hiệu, xuất sắc và hỗ trợ sáng tác trong năm 2024.",
        "Nếu chưa phải hội viên của Hội Nghệ sĩ Nhiếp ảnh Việt Nam: Ban Tổ chức sẽ hủy toàn bộ tác phẩm tham gia dự thi, không xét kết nạp hội viên nếu đủ điều kiện kết nạp năm 2024."
    ]
};

export const GrievanceSection: React.FC<GrievanceSectionProps> = ({ data }) => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={5} className="text-base font-bold tracking-wide leading-loose text-blue-950 max-md:max-w-full">
                {data.title}
            </Title>
            <div className="flex flex-col mt-4 w-full text-sm leading-5 text-neutral-600 max-md:max-w-full">
                {data.content.map((text, index) => (
                    <Paragraph key={index} className="max-md:max-w-full">
                        {text}
                    </Paragraph>
                ))}
                <div className="mt-2 max-md:max-w-full">
                    {data.consequences.map((consequence, index) => (
                        <React.Fragment key={index}>
                            {consequence}
                            <br />
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const GrievancePage: React.FC = () => {
    return <GrievanceSection data={grievanceData} />;
};