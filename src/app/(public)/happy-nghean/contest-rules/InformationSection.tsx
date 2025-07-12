import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

interface InformationSectionProps {
    title: string;
    description: string;
}

const InformationSectionInfo: React.FC<InformationSectionProps> = ({ title, description }) => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={5} className="text-base font-bold tracking-wide leading-loose text-blue-950 max-md:max-w-full">
                {title}
            </Title>
            <Paragraph className="mt-4 text-sm leading-none text-neutral-600 max-md:max-w-full">
                {description}
            </Paragraph>
        </div>
    );
};

const InformationSection: React.FC = () => {
    return (
        <InformationSectionInfo
            title="IX. HÌNH THỨC TIẾP NHẬN TÁC PHẨM DỰ THI"
            description="Các tác giả, nhóm tác giả gửi tác phẩm dự thi tại: https://happy.vietnam.vn./."
        />
    );
};

export default InformationSection;