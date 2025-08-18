import * as React from 'react';
import { Typography } from 'antd';
const { Text, Title } = Typography;
export interface RegulationStepProps {
    title: string;
    description: string;
}

export interface RegulationsProps {
}
export const RegulationStep: React.FC<RegulationStepProps> = ({ title, description }) => {
    return (
        <div className="flex flex-col mt-4 w-full max-md:max-w-full">
            <Title level={5} className="text-base font-bold tracking-wide leading-loose text-neutral-950 max-md:max-w-full">
                {title}
            </Title>
            <Text className="mt-2 text-sm leading-5 text-neutral-600 max-md:max-w-full">
                {description}
            </Text>
        </div>
    );
};
const regulationSteps = [
    {
        title: "Bước 1: vòng Sơ khảo",
        description: "Trên cở sở tập hợp tác phẩm của các tác giả gửi đến, Hội đồng Giám khảo vòng Sơ khảo tiến hành lựa chọn các tác phẩm đáp ứng tiêu chí ở mục IV của Thể lệ Cuộc thi."
    },
    {
        title: "Bước 2: vòng Chung khảo",
        description: "Các tác phẩm vào vòng Chung khảo sẽ được Hội đồng Giám khảo vòng Chung khảo chấm và xét chọn, kết quả sẽ được trình Ban Tổ chức xem xét và ký quyết định công nhận giải thưởng."
    }
];

export const Regulations: React.FC<RegulationsProps> = () => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={4} className="text-base font-bold tracking-wide leading-loose text-blue-950 max-md:max-w-full">
                VII. QUY CHẾ CHẤM GIẢI
            </Title>
            {regulationSteps.map((step, index) => (
                <RegulationStep
                    key={index}
                    title={step.title}
                    description={step.description}
                />
            ))}
        </div>
    );
};