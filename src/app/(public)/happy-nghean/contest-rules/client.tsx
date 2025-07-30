"use client";

<<<<<<< HEAD
import { useAuth } from "@/providers/auth";

export const ImageRule = () => {
    const { getStatic } = useAuth();

    return (
        <section>
            <img src={getStatic("/images/rulenghean.jpg")} alt="Happy" className="w-full absolute h-[200px] object-cover" />
        </section>
    );
};
=======
import { List, Typography } from "antd";
import { AwardStructure } from "./AwardStructure";
import { RegulationsComponent } from "./RegulationsComponent";
import { Organization } from "./Organization";
import { Regulations } from "./Regulations";
import { GrievancePage } from "./GrievancePage";
import InformationSection from "./InformationSection";
import MinistryHeader from "./MinistryHeader";
const { Title, Paragraph, Text, Link } = Typography;

interface NavigationItem {
    text: string;
}
interface SectionProps {
    title: string;
    content: string[];
}

interface ContentSectionProps {
    mainTitle: string;
    sections: SectionProps[];
}
interface CriteriaItemProps {
    title: string;
    content: React.ReactNode;
}

interface CriteriaListProps {
    items: CriteriaItemProps[];
}

const CriteriaItem: React.FC<CriteriaItemProps> = ({ title, content }) => {
    return (
        <div className="flex flex-col mt-4 w-full max-md:max-w-full">
            <Title level={5} className="text-base font-bold tracking-wide leading-loose text-neutral-950 max-md:max-w-full">
                {title}
            </Title>
            <Paragraph className="mt-2 text-sm leading-5 text-neutral-600 max-md:max-w-full">{content}</Paragraph>
        </div>
    );
};

const criteriaData = [
    {
        title: "1. Tiêu chí chung về nội dung",
        content: (
            <>
                Giới thiệu, quảng bá hình ảnh đất nước, con người Việt Nam, các giá trị văn hóa, thiên nhiên trên khắp mọi miền Tổ quốc; khơi dậy niềm tự tôn
                dân tộc và khát vọng phát triển trong mọi tầng lớp nhân dân nhằm chung tay xây dựng đất nước Việt Nam ngày càng phồn vinh, thịnh vượng và hạnh
                phúc.
                <br />
                <br />
                Phản ánh một cách chân thực, sinh động những thành tựu phát triển trên mọi mặt của đời sống chính trị, kinh tế, văn hóa – xã hội của Việt Nam,
                đặc biệt trong công cuộc đổi mới, phát triển và hội nhập quốc tế.
                <br />
                <br />
                Truyền tải những tri thức có giá trị, thu hút được sự quan tâm mạnh mẽ đối với công chúng và có sức lan tỏa rộng rãi ở trong và ngoài nước.
                <br />
                <br />
                Không vi phạm chủ trương, đường lối của Đảng, chính sách, pháp luật của Nhà nước và quy định của Cuộc thi; phù hợp với thuần phong, mỹ tục và
                truyền thống văn hóa dân tộc.
            </>
        ),
    },
    {
        title: "2. Tiêu chí đối với hạng mục ảnh",
        content: (
            <>
                Ảnh dự thi là ảnh đơn, ảnh bộ dưới dạng kỹ thuật số, file ảnh có định dạng jpg. Kích thước của chiều ngắn nhất tối thiểu 3.000 pixel.
                <br />
                <br />
                Mỗi một tác giả được gửi không giới hạn số lượng tác phẩm dự thi (cả ảnh đơn và ảnh bộ). Tên tác giả được lấy theo tên trong căn cước công dân
                hoặc hộ chiếu.
                <br />
                <ul>
                    <li>
                        <span className="font-semibold leading-5">Ảnh đơn:</span> mỗi ảnh là một tác phẩm.
                    </li>
                    <li>
                        <span className="font-semibold leading-5">Ảnh bộ:</span> mỗi bộ ảnh được coi là một tác phẩm, gồm tối thiểu 05 ảnh và tối đa không quá
                        10 ảnh. Ban Tổ chức khuyến khích bộ ảnh có maket trình bày và phần giới thiệu nội dung của bộ ảnh (tối đa 150 từ). Tác giả phải đánh số
                        thứ tự của bộ ảnh.
                    </li>
                    <li>Trong trường hợp tác giả gửi ảnh dự thi bao gồm cả ảnh đơn và ảnh bộ thì ảnh đơn không được trùng với ảnh trong bộ ảnh.</li>
                </ul>
                <br />
                Tác phẩm tham dự phải được sáng tác bằng phương pháp hiện thực, không chấp nhận ảnh cắt ghép, thêm, bớt hoặc làm sai lệch thực tế (trừ thể loại
                ảnh panorama).
                <br />
                <br />
                Ảnh không được bo viền, không được hiển thị các thông tin như: tên, chữ chìm, địa danh…
            </>
        ),
    },
    {
        title: "3. Tiêu chí đối với hạng mục video",
        content: (
            <>
                Video dự thi dưới dạng kỹ thuật số, file video có định dạng mp4. Chất lượng hình ảnh video đạt tối thiểu Full HD trở lên. Mỗi video có độ dài
                tối đa không quá 05 phút. Dung lượng file không vượt quá 200MB.
                <br />
                Mỗi một tác giả được gửi không giới hạn số lượng tác phẩm dự thi. Tên tác giả, đại diện nhóm tác giả được lấy theo tên trong căn cước công dân
                hoặc hộ chiếu.
                <br />
                Video dự thi gồm các thể loại: phóng sự, phim tài liệu, phim video ngắn, tiểu phẩm… được ghi hình bằng bất cứ thiết bị nào có hỗ trợ chức năng
                quay phim.
                <br />
                Nội dung và cốt truyện rõ ràng, phù hợp với thông điệp và chủ đề cuộc thi. Video là sản phẩm truyền thông nguyên bản, do tác giả sở hữu bản
                quyền, không sao chép từ bất cứ nguồn nào mà chưa được sự cho phép về bản quyền hình ảnh, âm thanh, lời thoại…
                <br />
                Các nhân vật xuất hiện trong video phải được sự đồng ý của nhân vật hoặc người giám hộ của nhân vật đó.
            </>
        ),
    },
    {
        title: "4. Thời gian sáng tác",
        content: (
            <>
                Tác phẩm được sáng tác từ ngày 01/01/2022 đến thời điểm nhận tác phẩm.
                <br />
                Tác phẩm dự thi chưa được gửi dự thi hoặc đoạt giải tại bất kỳ cuộc thi và triển lãm nào trước đây.
                <br />
                Tác phẩm ảnh dự thi chưa từng đạt giải hoặc được chọn triển lãm tại các cuộc thi cấp khu vực, quốc gia, quốc tế do Hội Nghệ sĩ Nhiếp ảnh Việt
                Nam tổ chức và phối hợp tổ chức.
            </>
        ),
    },
    {
        title: "5. Bản quyền tác giả",
        content: (
            <>
                Tác giả chịu trách nhiệm trước pháp luật về bản quyền đối với tác phẩm dự thi.
                <br />
                Ban Tổ chức không chịu trách nhiệm về những tranh chấp quyền tác giả và các quyền liên quan. Ban Tổ chức sẽ thu hồi giải thưởng khi phát hiện có
                vi phạm quyền tác giả, quyền liên quan theo quy định của pháp luật.
                <br />
                Trong trường hợp cần thiết, Ban Tổ chức sẽ yêu cầu tác giả nộp file gốc để kiểm chứng thông tin.
                <br />
                Ban Tổ chức Cuộc thi được phép sử dụng miễn phí các tác phẩm dự thi để phục vụ công tác quảng bá Cuộc thi và tuyên truyền đối ngoại mà không
                phải chi trả bất kỳ chi phí nào.
            </>
        ),
    },
];

const CriteriaList: React.FC = () => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={4} className="text-base font-bold tracking-wide leading-loose text-blue-950">
                IV. TIÊU CHÍ CỦA TÁC PHẨM DỰ THI
            </Title>
            {criteriaData.map((item, index) => (
                <CriteriaItem key={index} title={item.title} content={item.content} />
            ))}
        </div>
    );
};

const ContentSection: React.FC<ContentSectionProps> = ({ mainTitle, sections }) => {
    return (
        <div className="flex flex-col mt-6 w-full max-md:max-w-full">
            <Title level={3} className="text-base font-bold tracking-wide leading-loose text-blue-950 max-md:max-w-full">
                {mainTitle}
            </Title>
            {sections.map((section, index) => (
                <Section key={index} {...section} />
            ))}
        </div>
    );
};

const Section: React.FC<SectionProps> = ({ title, content }) => {
    return (
        <div className="flex flex-col mt-4 w-full max-md:max-w-full">
            <Title level={4} className="text-base font-bold tracking-wide leading-loose text-neutral-950 max-md:max-w-full">
                {title}
            </Title>
            {content.map((paragraph, index) => (
                <Paragraph key={index} className="mt-2 text-sm leading-5 text-neutral-600 max-md:max-w-full">
                    {paragraph}
                </Paragraph>
            ))}
        </div>
    );
};

export function ClientCompment() {
    const paragraphs = [
        "Việt Nam hạnh phúc – Happy Vietnam là Cuộc thi ảnh, video về đề tài quyền con người ở Việt Nam do Bộ Thông tin và Truyền thông tổ chức định kỳ hằng năm và lần đầu tiên được tổ chức năm 2023. Đây là Cuộc thi mang tính đại chúng dành cho các tác giả, cả chuyên nghiệp và không chuyên, người Việt Nam và người nước ngoài, ở trong nước hay ở ngoài nước đều có thể tham gia.",
        "Năm 2024, Cuộc thi được tổ chức lần thứ 2, được phát động trên quy mô toàn quốc nhằm thu hút sự tham gia của đông đảo các tác giả trên khắp mọi miền đất nước.",
        "Để Cuộc thi được tổ chức một cách nghiêm túc, minh bạch, công bằng, khách quan, Bộ Thông tin và Truyền thông công bố Thể lệ cuộc thi như sau:",
    ];

    const navigationItems: NavigationItem[] = [
        { text: "Mục đích, yêu cầu" },
        { text: "Đối tượng dự thi" },
        { text: "Hạng mục tác phẩm dự thi" },
        { text: "Tiêu chí của tác phẩm dự thi" },
        { text: "Cơ cấu giải thưởng" },
        { text: "Cơ quản chỉ đạo, ban tổ chức, đơn vị tổ chức thực hiện, hội đồng giám khảo, ban thư ký" },
        { text: "Quy chế chấm giải" },
        { text: "Giải quyết khiếu nại, tố cáo và xử lý vi phạm" },
        { text: "Hình thức tiếp nhận và tác phẩm dự thi" },
    ];

    const contentData = [
        {
            mainTitle: "I. MỤC ĐÍCH, YÊU CẦU",
            sections: [
                {
                    title: "1. Mục đích",
                    content: [
                        "Phát hiện và tôn vinh những khoảnh khắc, những câu chuyện có ý nghĩa về mọi mặt của đời sống chính trị, kinh tế, văn hóa – xã hội của Việt Nam thông qua những tác phẩm ảnh, video của các tác giả trong nước và quốc tế gửi tham dự, nhằm khẳng định một cách sinh động những thành tựu mà Việt Nam đạt được trong lĩnh vực quyền con người.",
                        "Huy động sức mạnh tổng hợp của mọi tầng lớp nhân dân ở trong nước, cộng đồng người Việt Nam ở ngoài nước và bạn bè quốc tế vào công tác truyền thông, quảng bá hình ảnh đất nước, con người Việt Nam ra thế giới nhằm khẳng định với thế giới rằng Việt Nam là một đất nước thanh bình, tươi đẹp, đang phát triển năng động và là một quốc gia hạnh phúc.",
                    ],
                },
                {
                    title: "2. Yêu cầu",
                    content: [
                        "Các tác phẩm dự thi phải đảm bảo tính pháp lý, không vi phạm bản quyền. Tác giả gửi tác phẩm dự thi phải hoàn toàn chịu trách nhiệm về bản quyền của tác phẩm của mình.",
                        "Tác phẩm dự thi phải có tính quảng bá cao, đáp ứng được các tiêu chí về chất lượng nghệ thuật, từ nội dung cho đến hình thức thể hiện không được vi phạm thuần phong mỹ tục và các quy định của pháp luật Việt Nam.",
                        "Khuyến khích ứng dụng công nghệ thông tin, truyền thông hiện đại nhằm tạo hiệu ứng truyền thông tốt đối với công chúng.",
                    ],
                },
            ],
        },
        {
            mainTitle: "II. ĐỐI TƯỢNG DỰ THI",
            sections: [
                {
                    title: "",
                    content: [
                        "Đối tượng dự thi: công dân Việt Nam và người nước ngoài từ 15 tuổi trở lên.",
                        "Các thành viên Ban Tổ chức, Hội đồng Giám khảo, Ban Thư ký không được tham gia dự thi.",
                    ],
                },
            ],
        },
        {
            mainTitle: "III. HẠNG MỤC TÁC PHẨM DỰ THI",
            sections: [
                {
                    title: "",
                    content: ["Cuộc thi gồm có 02 hạng mục: ảnh và video."],
                },
            ],
        },
    ];
    return (
        <div className="w-full">
            <div className="mt-6 text-sm leading-5 text-neutral-600 max-md:max-w-full">
                <Text className="font-semibold leading-5 text-blue-950">Việt Nam hạnh phúc – Happy Vietnam</Text>
                {paragraphs.map((paragraph, index) => (
                    <Paragraph key={index} className="mt-4">
                        {paragraph}
                    </Paragraph>
                ))}
            </div>
            {/* <List
                className="mt-6 text-sm leading-5 text-blue-700 max-md:max-w-full"
                dataSource={navigationItems}
                renderItem={(item) => (
                    <List.Item tabIndex={0} role="button">
                        {item.text}
                    </List.Item>
                )}
            /> */}
            {contentData.map((e, idx) => (
                <ContentSection key={idx} {...e} />
            ))}
            <CriteriaList />
            <AwardStructure />
            <RegulationsComponent />
            <Organization />
            <Regulations />
            <GrievancePage />
            <InformationSection />
            <MinistryHeader />
        </div>
    );
}
>>>>>>> a9d6c3a8b8226c0165e50519a97e1ae7fd6d3948
