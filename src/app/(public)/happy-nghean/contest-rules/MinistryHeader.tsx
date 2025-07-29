import React from 'react';
import { Typography } from 'antd';

const { Text } = Typography;

interface MinistryTitleProps {
    text: string;
}

const MinistryTitle: React.FC<MinistryTitleProps> = ({ text }) => {
    return (
        <Text className="mt-6 text-base font-bold tracking-wide leading-loose text-right text-blue-950 max-md:max-w-full">
            {text}
        </Text>
    );
};

const MinistryHeader: React.FC = () => {
    return (
        <div className='w-full text-right'>
            <MinistryTitle text="BỘ THÔNG TIN VÀ TRUYỀN THÔNG" />
        </div>
    );
};

export default MinistryHeader;