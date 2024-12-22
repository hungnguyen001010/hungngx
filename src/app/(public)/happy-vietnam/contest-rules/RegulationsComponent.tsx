import * as React from 'react';
export interface SectionProps {
    title: string;
    content: string | React.ReactNode;
}

export interface ListItemProps {
    items: string[];
}

export const ListItems: React.FC<ListItemProps> = ({ items }) => (
    <ul>
        {items.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
    </ul>
);

export const Section: React.FC<SectionProps> = ({ title, content }) => (
    <div className="flex flex-col mt-4 w-full max-md:max-w-full">
        <div className="text-base font-bold tracking-wide leading-loose text-neutral-950 max-md:max-w-full">
            {title}
        </div>
        <div className="mt-2 text-sm leading-5 text-neutral-600 max-md:max-w-full">
            {content}
        </div>
    </div>
);

const organizingCommitteeItems = [
    'Lãnh đạo Bộ Thông tin và Truyền thông: Trưởng Ban Tổ chức;',
    'Lãnh đạo Cục Thông tin đối ngoại, Bộ Thông tin và Truyền thông: Phó Trưởng Ban Thường trực;',
    'Lãnh đạo Hội Nghệ sĩ Nhiếp ảnh Việt Nam: Phó trưởng Ban;',
    'Lãnh đạo Cục Đối ngoại, Bộ Công an: Ủy viên;',
    'Lãnh đạo Vụ Thông tin Báo chí, Bộ Ngoại giao: Ủy viên;',
    'Lãnh đạo Vụ Thông tin đối ngoại và hợp tác quốc tế, Ban Tuyên giáo Trung ương: Ủy viên;',
    'Lãnh đạo Cục Hợp tác quốc tế, Bộ Văn hóa, Thể thao và Du lịch: Ủy viên;',
    'Lãnh đạo Trung tâm Báo chí và Hợp tác truyền thông quốc tế, Cục Thông tin đối ngoại, Bộ Thông tin và Truyền thông: Ủy viên;',
    'Lãnh đạo các phòng ban liên quan thuộc Cục Thông tin đối ngoại và Trung tâm Báo chí và Hợp tác truyền thông quốc tế, Bộ Thông tin và Truyền thông: Ủy viên.'
];

const implementationItems = [
    'Phối hợp với các đơn vị liên quan giúp Ban Tổ chức triển khai, tuyên truyền phổ biến rộng rãi, hướng dẫn thực hiện Thể lệ Cuộc thi.',
    'Là đầu mối tiếp nhận các tác phẩm dự thi.',
    'Huy động các nguồn tài trợ hợp pháp từ các tổ chức, cá nhân ủng hộ quá trình xét giải và tổ chức Lễ trao giải.',
    'Chịu trách nhiệm về cơ sở vật chất và nguồn nhân lực phục vụ quá trình tổ chức Cuộc thi.'
];

export const RegulationsComponent: React.FC = () => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <div className="text-base font-bold tracking-wide leading-6 text-blue-950 max-md:max-w-full">
                VI. CƠ QUAN CHỈ ĐẠO, BAN TỔ CHỨC, ĐƠN VỊ TỔ CHỨC THỰC HIỆN, HỘI ĐỒNG GIÁM KHẢO, BAN THƯ KÝ
            </div>

            <Section
                title="1. Cơ quan Chỉ đạo"
                content={
                    <>
                        Bộ Thông tin và Truyền thông
                        <br />
                        Hội Nghệ sĩ Nhiếp ảnh Việt Nam
                    </>
                }
            />

            <Section
                title="2. Ban Tổ chức"
                content={
                    <>
                        Ban Tổ chức Cuộc thi hằng năm do Lãnh đạo Bộ Thông tin và Truyền thông thành lập, có nhiệm vụ tổ chức Cuộc thi theo đúng quy trình, quy định hiện hành.
                        <br />
                        Chức năng, nhiệm vụ của Ban Tổ chức do Lãnh đạo Bộ Thông tin và Truyền thông quyết định.
                        <br />
                        <br />
                        <span className="font-semibold leading-5">Thành phần Ban Tổ chức gồm:</span>
                        <br />
                        <ListItems items={organizingCommitteeItems} />
                    </>
                }
            />

            <Section
                title="3. Đơn vị tổ chức thực hiện"
                content={
                    <>
                        <span className="font-semibold leading-5">
                            Đơn vị tổ chức thực hiện là Trung tâm Báo chí và Hợp tác truyền thông quốc tế, Cục Thông tin đối ngoại, Bộ Thông tin và Truyền thông có các trách nhiệm sau:
                        </span>
                        <br />
                        <ListItems items={implementationItems} />
                    </>
                }
            />
        </div>
    );
};