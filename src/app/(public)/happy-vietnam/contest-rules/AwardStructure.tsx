import React from 'react';
import { Typography } from 'antd';
import { AwardItem } from './AwardItem';

interface AwardData {
    medal: string;
    amount: string;
}

const awards: AwardData[] = [
    { medal: "01 Huy chương Vàng", amount: "70.000.000đ" },
    { medal: "02 Huy chương Bạc", amount: "20.000.000đ" },
    { medal: "03 Huy chương Đồng", amount: "10.000.000đ" },
    { medal: "10 giải Khuyến khích", amount: "5.000.000đ" },
    { medal: "01 tác phẩm được bình chọn nhiều nhất", amount: "5.000.000đ" }
];

const { Title, Paragraph } = Typography;

export const AwardStructure: React.FC = () => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={5} className="text-base font-bold tracking-wide leading-loose text-blue-950 max-md:max-w-full">
                V. CƠ CẤU GIẢI THƯỞNG
            </Title>
            <Paragraph className="mt-2 text-sm leading-5 text-neutral-600 max-md:max-w-full">
                Mỗi hạng mục dự thi (ảnh và video) có các giải thưởng và giá trị giải
                thưởng như sau:
                <ul>
                    {awards.map((award, index) => (
                        <AwardItem key={index} medal={award.medal} amount={award.amount} />
                    ))}
                </ul>
                Các tác giả đạt giải sẽ được Ban Tổ chức mời tham dự Lễ công bố và trao
                giải thưởng và giấy chứng nhận trên sóng truyền hình trực tiếp của Đài
                Truyền hình Việt Nam. Ban Tổ chức sẽ khấu trừ tiền thuế thu nhập cá nhân
                theo quy định hiện hành.
                <br />
                <br />
                Cơ cấu giải thưởng có thể thay đổi, căn cứ vào chất lượng tác phẩm của
                mỗi hạng mục. Ngoài ra, Ban Tổ chức sẽ tặng bằng khen cho các tác giả
                đoạt Huy chương Vàng, Bạc, Đồng và địa phương có nhiều tác phẩm tham dự
                cuộc thi nhất; địa phương có nhiều tác phẩm đạt giải nhất v.v…
                <br />
                <br />
                Những tác giả đạt Huy chương Vàng, Bạc, Đồng, Khuyến khích của hạng mục
                ảnh được tính điểm xét tước hiệu và tham dự xét Giải thưởng Nhiếp ảnh
                xuất sắc hằng năm; các tác phẩm đạt giải và chọn triển lãm sẽ được xét
                hỗ trợ sáng tác theo quy định của Hội Nghệ sĩ Nhiếp ảnh Việt Nam. Đối
                với các tác giả chưa là hội viên Hội Nghệ sĩ Nhiếp ảnh Việt Nam thì mỗi
                tác phẩm đạt giải hoặc chọn triển lãm được tính điểm khi xét kết nạp hội
                viên theo Quy chế của Hội.
            </Paragraph>
        </div>
    );
};