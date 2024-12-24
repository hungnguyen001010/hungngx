export const LOCATION_OPTIONS = [
    { value: "all", label: "Tất cả", default: true },
    { value: "hochiminh", label: "Hồ Chí Minh" },
    { value: "hanoi", label: "Hà Nội" },
    { value: "backan", label: "Bắc Kạn" },
    { value: "tuyenquang", label: "Tuyên Quang" },
    { value: "thainguyen", label: "Thái Nguyên" },
    { value: "baclieu", label: "Bạc Liêu" },
    { value: "bacninh", label: "Bắc Ninh" },
    { value: "bentre", label: "Bến Tre" },
    { value: "gialai", label: "Gia Lai" },
    { value: "quantri", label: "Quảng Trị" },
];

export const ORG_TYPE_OPTIONS = [
    { value: "INDIVIDUAL", label: "Cá nhân", default: true },
    { value: "ORGANIZATION", label: "Tổ chức" },
];

export const JOB_OPTIONS = [
    { value: "singer", label: "Ca sĩ" },
    { value: "nghesi", label: "Nghệ sĩ" },
    { value: "cauthu", label: "Cầu thủ" },
]

export function getLabelLocation(val: string, def: string = "") {
    return LOCATION_OPTIONS.find(e => e.value == val)?.label || def;
}
export function getLabelOriType(val: string, def: string = "") {
    return ORG_TYPE_OPTIONS.find(e => e.value == val)?.label || def;
}
export function getLabelJob(val: string, def: string = "") {
    return JOB_OPTIONS.find(e => e.value == val)?.label || def;
}