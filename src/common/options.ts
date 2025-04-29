export const LOCATION_OPTIONS = [
    { value: "all", label: "Tất cả", default: true },
    { value: "toan-quoc", label: "Toàn Quốc" },
    { value: "ho-chi-minh", label: "Hồ Chí Minh" },
    { value: "ha-noi", label: "Hà Nội" },
    { value: "hai-phong", label: "Hải Phòng" },
    { value: "da-nang", label: "Đà Nẵng" },
    { value: "can-tho", label: "Cần Thơ" },
    { value: "an-giang", label: "An Giang" },
    { value: "ba-ria-vung-tau", label: "Bà Rịa - Vũng Tàu" },
    { value: "bac-giang", label: "Bắc Giang" },
    { value: "bac-kan", label: "Bắc Kạn" },
    { value: "bac-lieu", label: "Bạc Liêu" },
    { value: "bac-ninh", label: "Bắc Ninh" },
    { value: "ben-tre", label: "Bến Tre" },
    { value: "binh-dinh", label: "Bình Định" },
    { value: "binh-duong", label: "Bình Dương" },
    { value: "binh-phuoc", label: "Bình Phước" },
    { value: "binh-thuan", label: "Bình Thuận" },
    { value: "ca-mau", label: "Cà Mau" },
    { value: "cao-bang", label: "Cao Bằng" },
    { value: "dak-lak", label: "Đắk Lắk" },
    { value: "dak-nong", label: "Đắk Nông" },
    { value: "dien-bien", label: "Điện Biên" },
    { value: "dong-nai", label: "Đồng Nai" },
    { value: "dong-thap", label: "Đồng Tháp" },
    { value: "gia-lai", label: "Gia Lai" },
    { value: "ha-giang", label: "Hà Giang" },
    { value: "ha-nam", label: "Hà Nam" },
    { value: "ha-tinh", label: "Hà Tĩnh" },
    { value: "hai-duong", label: "Hải Dương" },
    { value: "hau-giang", label: "Hậu Giang" },
    { value: "hoa-binh", label: "Hòa Bình" },
    { value: "hung-yen", label: "Hưng Yên" },
    { value: "khanh-hoa", label: "Khánh Hòa" },
    { value: "kien-giang", label: "Kiên Giang" },
    { value: "kon-tum", label: "Kon Tum" },
    { value: "lai-chau", label: "Lai Châu" },
    { value: "lam-dong", label: "Lâm Đồng" },
    { value: "lang-son", label: "Lạng Sơn" },
    { value: "lao-cai", label: "Lào Cai" },
    { value: "long-an", label: "Long An" },
    { value: "nam-dinh", label: "Nam Định" },
    { value: "nghe-an", label: "Nghệ An" },
    { value: "ninh-binh", label: "Ninh Bình" },
    { value: "ninh-thuan", label: "Ninh Thuận" },
    { value: "phu-tho", label: "Phú Thọ" },
    { value: "phu-yen", label: "Phú Yên" },
    { value: "quang-binh", label: "Quảng Bình" },
    { value: "quang-nam", label: "Quảng Nam" },
    { value: "quang-ngai", label: "Quảng Ngãi" },
    { value: "quang-ninh", label: "Quảng Ninh" },
    { value: "quang-tri", label: "Quảng Trị" },
    { value: "soc-trang", label: "Sóc Trăng" },
    { value: "son-la", label: "Sơn La" },
    { value: "tay-ninh", label: "Tây Ninh" },
    { value: "thai-binh", label: "Thái Bình" },
    { value: "thai-nguyen", label: "Thái Nguyên" },
    { value: "thanh-hoa", label: "Thanh Hóa" },
    { value: "thua-thien-hue", label: "Thừa Thiên Huế" },
    { value: "tien-giang", label: "Tiền Giang" },
    { value: "tra-vinh", label: "Trà Vinh" },
    { value: "tuyen-quang", label: "Tuyên Quang" },
    { value: "vinh-long", label: "Vĩnh Long" },
    { value: "vinh-phuc", label: "Vĩnh Phúc" },
    { value: "yen-bai", label: "Yên Bái" },
];

export const COUNTRY_OPTIONS = [
    { value: "all", label: "Tất cả", default: true },
    { value: "vn", label: "Việt Nam" },
    { value: "usa", label: "Mỹ" },
    { value: "en", label: "Anh" },
    { value: "ko", label: "Nhật" },
];
export const ORG_TYPE_OPTIONS = [
    { value: "INDIVIDUAL", label: "Cá nhân", default: true },
    { value: "ORGANIZATION", label: "Tổ chức" },
];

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
    return ORG_TYPE_OPTIONS.find(e => e.value == val)?.label || def;
}
export function getLabelJob(val: string, def: string = "") {
    return JOB_OPTIONS.find(e => e.value == val)?.label || def;
}
