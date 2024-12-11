import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';
// Mở rộng plugin relativeTime cho dayjs
dayjs.extend(relativeTime);
dayjs.locale('vi');

export const formatDate = (dateString) => {
    const date = dayjs(dateString);
    const now = dayjs();
    const differenceInHours = now.diff(date, 'hour');

    // Nếu quá 24 giờ, hiển thị định dạng ngày
    if (differenceInHours > 24) {
        return date.format('YYYY-MM-DD'); // Định dạng theo kiểu 2024-10-18
    }

    // Nếu dưới 24 giờ, hiển thị dạng thời gian tương đối
    return dayjs(dateString).fromNow();
};

export default dayjs;