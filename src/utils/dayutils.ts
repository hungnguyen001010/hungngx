import dayjs from "dayjs";
import countries from "i18n-iso-countries";
import vi from "i18n-iso-countries/langs/vi.json";
import en from "i18n-iso-countries/langs/en.json";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/vi";
import "dayjs/locale/en";
import "dayjs/locale/fr";
import "dayjs/locale/ar";
import "dayjs/locale/de";
import "dayjs/locale/es";
import "dayjs/locale/ja";
import "dayjs/locale/km";
import "dayjs/locale/ko";
import "dayjs/locale/ru";
import "dayjs/locale/th";
import "dayjs/locale/id";
import "dayjs/locale/pt";
import "dayjs/locale/hi";
import "dayjs/locale/ur";
// import "dayjs/locale/tr";
// import "dayjs/locale/bn";
// import "dayjs/locale/fa";
// import "dayjs/locale/pl";
// import "dayjs/locale/ms";
// import "dayjs/locale/uk";
// import "dayjs/locale/nl";
// import "dayjs/locale/ro";
// import "dayjs/locale/el";
// import "dayjs/locale/hu";
// import "dayjs/locale/sv";
// import "dayjs/locale/cs";
// import "dayjs/locale/he";
// import "dayjs/locale/nb";

// Mở rộng plugin relativeTime cho dayjs
dayjs.extend(relativeTime);
dayjs.locale("vi");
countries.registerLocale(vi);

export const setLocale = lang => {
    dayjs.locale(lang);
    countries.registerLocale(lang != "vi" ? en : vi);
};

export const getDateTimeDay = () => {
    const today = new Date(); // Lấy ngày hiện tại
    today.setHours(0, 0, 0, 0); // Đặt giờ, phút, giây, milliseconds về 0
    return today.getTime(); // Lấy timestamp
};

export const getFullDate = (dateString: string | number): string => {
    const date = dayjs(dateString);
    return date.format("YYYY-MM-DD HH:mm:ss");
};

export const getDateSEO = (dateString: string | number): string => {
    // Chuyển đổi timestamp (timespan) thành ngày theo định dạng ISO với timezone UTC
    return dayjs(dateString).format("YYYY-MM-DDTHH:mm:ssZ");
};

export const formatDate = (dateString: string | number, format: string = "", forceDay: boolean = false): string => {
    const date = dayjs(dateString);
    const now = dayjs();
    const differenceInHours = now.diff(date, "hour");

    // Nếu quá 24 giờ, hiển thị định dạng ngày
    if (forceDay || differenceInHours > 24) {
        if (format && format.length > 0) {
            return date.format(format);
        }
        return date.format("DD/MM/YYYY");
    }

    // Nếu dưới 24 giờ, hiển thị dạng thời gian tương đối
    return dayjs(dateString).fromNow();
};

export const getTimeStatus = (tsStart: string | number, tsEnd: string | number) => {
    const now = dayjs();
    const startDate = dayjs(tsStart);
    const endDate = dayjs(tsEnd);

    if (now.isAfter(endDate)) {
        return { type: 0, msg: startDate.format("DD/MM/YYYY") };
    } else if (now.isAfter(startDate) && now.isBefore(endDate)) {
        return { type: 1, msg: "Đang diễn ra" };
    } else {
        const diffDays = now.diff(startDate, "day");
        if (diffDays === 0) {
            return { type: 2, msg: `Hôm nay • ${startDate.format("HH:mm A")}` };
        } else if (diffDays === 1) {
            return { type: 3, msg: `Hôm mai • ${startDate.format("HH:mm A")}` };
        } else if (diffDays >= 0 && diffDays <= 7) {
            return { type: 4, msg: `${startDate.format("dddd")} • ${startDate.format("HH:mm A")}` };
        } else {
            return { type: 5, msg: startDate.format("DD/MM/YYYY") };
        }
    }
};
countries.registerLocale(en);
export const getCountryList = (lang: string) => {
    return Object.entries(countries.getNames(lang, { select: "official" })).map(([code, name]) => ({
        label: name,
        value: code.toLowerCase(),
    }));
};

export default dayjs;
