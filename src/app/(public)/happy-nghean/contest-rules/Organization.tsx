import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;
export interface SectionProps {
    title: string;
    content: string[];
}

export interface OrganizationProps {
    sections: SectionProps[];
}

export const Section: React.FC<SectionProps> = ({ title, content }) => {
    return (
        <div className="flex flex-col mt-4 w-full max-md:max-w-full">
            <Title level={5} className="text-base font-bold tracking-wide leading-loose text-neutral-950">
                {title}
            </Title>
            {content.map((text, index) => (
                <Paragraph key={index} className="mt-2 text-sm leading-5 text-neutral-600">
                    {text}
                </Paragraph>
            ))}
        </div>
    );
};

const organizationData = {
    sections: [
        {
            title: "1. Cơ quan Chỉ đạo",
            content: [
                "Bộ Thông tin và Truyền thông\nHội Nghệ sĩ Nhiếp ảnh Việt Nam"
            ]
        },
        {
            title: "2. Ban Tổ chức",
            content: [
                "Ban Tổ chức Cuộc thi hằng năm do Lãnh đạo Bộ Thông tin và Truyền thông thành lập, có nhiệm vụ tổ chức Cuộc thi theo đúng quy trình, quy định hiện hành.\nChức năng, nhiệm vụ của Ban Tổ chức do Lãnh đạo Bộ Thông tin và Truyền thông quyết định.\nThành phần Ban Tổ chức gồm:\nLãnh đạo Bộ Thông tin và Truyền thông: Trưởng Ban Tổ chức;\nLãnh đạo Cục Thông tin đối ngoại, Bộ Thông tin và Truyền thông: Phó Trưởng Ban Thường trực;\nLãnh đạo Hội Nghệ sĩ Nhiếp ảnh Việt Nam: Phó trưởng Ban;\nLãnh đạo Cục Đối ngoại, Bộ Công an: Ủy viên;\nLãnh đạo Vụ Thông tin Báo chí, Bộ Ngoại giao: Ủy viên;\nLãnh đạo Vụ Thông tin đối ngoại và hợp tác quốc tế, Ban Tuyên giáo Trung ương: Ủy viên;\nLãnh đạo Cục Hợp tác quốc tế, Bộ Văn hóa, Thể thao và Du lịch: Ủy viên;\nLãnh đạo Trung tâm Báo chí và Hợp tác truyền thông quốc tế, Cục Thông tin đối ngoại, Bộ Thông tin và Truyền thông: Ủy viên;\nLãnh đạo các phòng ban liên quan thuộc Cục Thông tin đối ngoại và Trung tâm Báo chí và Hợp tác truyền thông quốc tế, Bộ Thông tin và Truyền thông: Ủy viên."
            ]
        },
        {
            title: "3. Đơn vị tổ chức thực hiện",
            content: [
                "Đơn vị tổ chức thực hiện là Trung tâm Báo chí và Hợp tác truyền thông quốc tế, Cục Thông tin đối ngoại, Bộ Thông tin và Truyền thông có các trách nhiệm sau:",
                "Phối hợp với các đơn vị liên quan giúp Ban Tổ chức triển khai, tuyên truyền phổ biến rộng rãi, hướng dẫn thực hiện Thể lệ Cuộc thi.\nLà đầu mối tiếp nhận các tác phẩm dự thi.\nHuy động các nguồn tài trợ hợp pháp từ các tổ chức, cá nhân ủng hộ quá trình xét giải và tổ chức Lễ trao giải.\nChịu trách nhiệm về cơ sở vật chất và nguồn nhân lực phục vụ quá trình tổ chức Cuộc thi."
            ]
        },
        {
            title: "4. Hội đồng Giám khảo",
            content: [
                "Hội đồng Giám khảo do Ban Tổ chức quyết định thành lập trên cơ sở đề xuất của Hội Nghệ sĩ Nhiếp ảnh Việt Nam và đơn vị tổ chức thực hiện.\n\nHội đồng Giám khảo gồm Hội đồng Giám khảo vòng Sơ khảo và Hội đồng Giám khảo vòng Chung khảo, hoạt động theo Quy chế làm việc do Ban Tổ chức phê duyệt."
            ]
        },
        {
            title: "5. Ban Thư ký",
            content: [
                "Ban Thư ký do Ban Tổ chức quyết định thành lập trên cơ sở đề xuất của đơn vị tổ chức thực hiện.\n\nBan Thư ký có nhiệm vụ giúp Ban Tổ chức, Hội đồng Giám khảo, thực hiện các công việc theo chức năng, nhiệm vụ của mình."
            ]
        }
    ]
};

export const Organization: React.FC = () => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={4} className="text-base font-bold tracking-wide leading-6 text-blue-950">
                VI. CƠ QUAN CHỈ ĐẠO, BAN TỔ CHỨC, ĐƠN VỊ TỔ CHỨC THỰC HIỆN, HỘI ĐỒNG GIÁM KHẢO, BAN THƯ KÝ
            </Title>
            {organizationData.sections.map((section, index) => (
                <Section key={index} {...section} />
            ))}
        </div>
    );
};