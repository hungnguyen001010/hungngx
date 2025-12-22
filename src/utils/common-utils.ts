function toLowerCaseNonAccentVietnamese(str: string): string {
    str = str.toLowerCase();
    //     We can also use this instead of from line 11 to line 17
    str = str.replace(/\u00E0|\u00E1|\u1EA1|\u1EA3|\u00E3|\u00E2|\u1EA7|\u1EA5|\u1EAD|\u1EA9|\u1EAB|\u0103|\u1EB1|\u1EAF|\u1EB7|\u1EB3|\u1EB5/g, "a");
    str = str.replace(/\u00E8|\u00E9|\u1EB9|\u1EBB|\u1EBD|\u00EA|\u1EC1|\u1EBF|\u1EC7|\u1EC3|\u1EC5/g, "e");
    str = str.replace(/\u00EC|\u00ED|\u1ECB|\u1EC9|\u0129/g, "i");
    str = str.replace(/\u00F2|\u00F3|\u1ECD|\u1ECF|\u00F5|\u00F4|\u1ED3|\u1ED1|\u1ED9|\u1ED5|\u1ED7|\u01A1|\u1EDD|\u1EDB|\u1EE3|\u1EDF|\u1EE1/g, "o");
    str = str.replace(/\u00F9|\u00FA|\u1EE5|\u1EE7|\u0169|\u01B0|\u1EEB|\u1EE9|\u1EF1|\u1EED|\u1EEF/g, "u");
    str = str.replace(/\u1EF3|\u00FD|\u1EF5|\u1EF7|\u1EF9/g, "y");
    str = str.replace(/\u0111/g, "d");
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); // Huyền sắc hỏi ngã nặng
    str = str.replace(/\u02C6|\u0306|\u031B/g, ""); // Â, Ê, Ă, Ơ, Ư
    return str;
}

export function toLowerVietNam(str: string): string {
    return toLowerCaseNonAccentVietnamese(str);
}

export function textIncludes(str: string, match: string): boolean {
    if (str == null || !str) {
        return false;
    }
    if (match == null || !match) {
        return true;
    }
    str = toLowerCaseNonAccentVietnamese(str);
    match = toLowerCaseNonAccentVietnamese(match);
    return str.includes(match);
}

export const validateEmail = (email: string) => {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        );
};

export const validateOtp = (otp: string) => {
    const otpRegex = /^\d{6}$/; // Kiểm tra OTP gồm đúng 6 chữ số
    return otpRegex.test(otp);
};

export const validateVietnamPhone = (phone: string): boolean => {
    if (!phone) {
        return false;
    }
    phone = phone.trim();
    if (!phone) {
        return false;
    }
    if (!/^\+?\d+$/.test(phone)) {
        return false;
    }

    if (phone.startsWith("+")) {
        if (phone.length > 17) {
            return false;
        }
    } else if (8 > phone.length || phone.length > 16) {
        return false;
    }

    // // Regex kiểm tra số điện thoại Việt Nam
    // const vietnamPhoneRegex = /^(?:\+84|84|0)(?:3[2-9]|5[689]|7[06-9]|8[1-5]|9[0-9])[0-9]{7}$/;

    return true;
};

export const validateCCCDCMND = (cccc: string): boolean => {
    if (!cccc) {
        return false;
    }
    cccc = cccc.trim();
    if (!cccc) {
        return false;
    }
    // Regex kiểm tra CMND hoặc CCCD
    const cccdCmndRegex = /^(?:\d{9}|\d{12})$/;

    const passportRegex = /^[A-Z0-9]{6,9}$/;

    // Trả về true nếu khớp với định dạng
    return cccdCmndRegex.test(cccc) || passportRegex.test(cccc);
};

export const formatFileSize = (size: number): string => {
    if (size === 0) return "0 B";
    const units = ["B", "KB", "MB", "GB", "TB", "PB"];
    const i = Math.floor(Math.log(size) / Math.log(1024));
    return `${(size / Math.pow(1024, i)).toFixed(2)} ${units[i]}`;
};

export const subListTwo = <T>(listAll: T[]): T[][] => {
    try {
        const index = listAll?.length / 2;
        const list1 = listAll.slice(0, index);
        const list2 = listAll.slice(index);
        return [list1, list2];
    } catch (_) {
        return [listAll, []];
    }
};

export function removeVietnameseTones(str: string): string {
    return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D");
}
