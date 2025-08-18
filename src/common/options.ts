import { useAuth } from "@/providers/auth";

export const LOCATION_OPTIONS = [
    { value: "all", label: "Tất cả", default: true },
    { value: "ha-noi", label: "Hà Nội" },
    { value: "ho-chi-minh", label: "Hồ Chí Minh" },
    { value: "thua-thien-hue", label: "Huế" },
    { value: "hai-phong", label: "Hải Phòng" },
    { value: "da-nang", label: "Đà Nẵng" },
    { value: "can-tho", label: "Cần Thơ" },
    { value: "an-giang", label: "An Giang" },
    { value: "bac-ninh", label: "Bắc Ninh" },
    { value: "ca-mau", label: "Cà Mau" },
    { value: "cao-bang", label: "Cao Bằng" },
    { value: "dak-lak", label: "Đắk Lắk" },
    { value: "dien-bien", label: "Điện Biên" },
    { value: "dong-nai", label: "Đồng Nai" },
    { value: "dong-thap", label: "Đồng Tháp" },
    { value: "gia-lai", label: "Gia Lai" },
    { value: "ha-tinh", label: "Hà Tĩnh" },
    { value: "hung-yen", label: "Hưng Yên" },
    { value: "khanh-hoa", label: "Khánh Hòa" },
    { value: "lai-chau", label: "Lai Châu" },
    { value: "lam-dong", label: "Lâm Đồng" },
    { value: "lang-son", label: "Lạng Sơn" },
    { value: "lao-cai", label: "Lào Cai" },
    { value: "nghe-an", label: "Nghệ An" },
    { value: "ninh-binh", label: "Ninh Bình" },
    { value: "phu-tho", label: "Phú Thọ" },
    { value: "quang-ngai", label: "Quảng Ngãi" },
    { value: "quang-ninh", label: "Quảng Ninh" },
    { value: "quang-tri", label: "Quảng Trị" },
    { value: "son-la", label: "Sơn La" },
    { value: "tay-ninh", label: "Tây Ninh" },
    { value: "thai-nguyen", label: "Thái Nguyên" },
    { value: "thanh-hoa", label: "Thanh Hóa" },
    { value: "vinh-long", label: "Vĩnh Long" },
    { value: "tuyen-quang", label: "Tuyên Quang" },
];

export const LOCATION_OPTIONS_EVENTS = [
    { value: "all", label: "Tất cả", default: true },
    { value: "toan-quoc", label: "Toàn Quốc" },
    { value: "ha-noi", label: "Hà Nội" },
    { value: "ho-chi-minh", label: "Hồ Chí Minh" },
    { value: "thua-thien-hue", label: "Huế" },
    { value: "hai-phong", label: "Hải Phòng" },
    { value: "da-nang", label: "Đà Nẵng" },
    { value: "can-tho", label: "Cần Thơ" },
    { value: "an-giang", label: "An Giang" },
    { value: "bac-ninh", label: "Bắc Ninh" },
    { value: "ca-mau", label: "Cà Mau" },
    { value: "cao-bang", label: "Cao Bằng" },
    { value: "dak-lak", label: "Đắk Lắk" },
    { value: "dien-bien", label: "Điện Biên" },
    { value: "dong-nai", label: "Đồng Nai" },
    { value: "dong-thap", label: "Đồng Tháp" },
    { value: "gia-lai", label: "Gia Lai" },
    { value: "ha-tinh", label: "Hà Tĩnh" },
    { value: "hung-yen", label: "Hưng Yên" },
    { value: "khanh-hoa", label: "Khánh Hòa" },
    { value: "lai-chau", label: "Lai Châu" },
    { value: "lam-dong", label: "Lâm Đồng" },
    { value: "lang-son", label: "Lạng Sơn" },
    { value: "lao-cai", label: "Lào Cai" },
    { value: "nghe-an", label: "Nghệ An" },
    { value: "ninh-binh", label: "Ninh Bình" },
    { value: "phu-tho", label: "Phú Thọ" },
    { value: "quang-ngai", label: "Quảng Ngãi" },
    { value: "quang-ninh", label: "Quảng Ninh" },
    { value: "quang-tri", label: "Quảng Trị" },
    { value: "son-la", label: "Sơn La" },
    { value: "tay-ninh", label: "Tây Ninh" },
    { value: "thai-nguyen", label: "Thái Nguyên" },
    { value: "thanh-hoa", label: "Thanh Hóa" },
    { value: "vinh-long", label: "Vĩnh Long" },
    { value: "tuyen-quang", label: "Tuyên Quang" },
];

export const COUNTRY_OPTIONS = [
    { value: "all", label: "Tất cả", default: true },
    { value: "vn", label: "Việt Nam" },
    { value: "usa", label: "Mỹ" },
    { value: "en", label: "Anh" },
    { value: "ko", label: "Nhật" },
];
export const useOrgTypeOptions = () => {
    const { t } = useAuth();
    return [
        { value: "INDIVIDUAL", label: t("options.orgType.INDIVIDUAL"), default: true },
        { value: "ORGANIZATION", label: t("options.orgType.ORGANIZATION") },
    ];
};

export const JOB_OPTIONS = [
    { value: "artists-and-creatives", label: "Văn hóa - Nghệ thuật" },
    { value: "scientists-and-educators", label: "Khoa học - Giáo dục" },
    { value: "business-leaders-and-entrepreneurs", label: "Kinh tế - Doanh nhân" },
    { value: "sports-figures", label: "Thể thao" },
    { value: "influencers-and-changemakers", label: "Người có sức ảnh hưởng cộng đồng" },
    { value: "political-and-diplomatic-figures", label: "Chính trị - Ngoại giao" },
    { value: "historical-figures", label: "Nhân vật lịch sử" },
    { value: "technology-innovators", label: "Công nghệ - Kỹ thuật" },
    { value: "healthcare-professionals", label: "Y tế - Sức khỏe" },
    { value: "outstanding-youths", label: "Thế hệ trẻ tiêu biểu" },
    { value: "overseas-vietnamese", label: "Người Việt Nam ở nước ngoài" },
];

export function getLabelLocation(val: string, def: string = "") {
    return LOCATION_OPTIONS.find(e => e.value == val)?.label || def;
}
export function getLabelOriType(val: string, def: string = "") {
    const options = useOrgTypeOptions();
    return options.find(e => e.value == val)?.label || def;
}
export function getLabelJob(val: string, def: string = "") {
    return JOB_OPTIONS.find(e => e.value == val)?.label || def;
}
