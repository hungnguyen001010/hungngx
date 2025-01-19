export const validateEmail = (email: string) => {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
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
        if (phone.length != 11) {
            return false;
        }
    } else if (phone.length != 10) {
        return false;
    }

    // Regex kiểm tra số điện thoại Việt Nam
    const vietnamPhoneRegex = /^(?:\+84|84|0)(?:3[2-9]|5[689]|7[06-9]|8[1-5]|9[0-9])[0-9]{7}$/;

    return vietnamPhoneRegex.test(phone);
}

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

    // Trả về true nếu khớp với định dạng
    return cccdCmndRegex.test(cccc);
}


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
