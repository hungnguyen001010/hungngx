import React from "react";
import DestinationGallery, { IDestinationGalleryDataProps } from "../Components/DestinationGallery";

const cultures = [
	{ title: 'Di tích lịch sử', thumbnailUrl: 'https://tinyurl.com/ditichlichsu', targetThumbnailUrl: 'di-tich-lich-su' },
	{ title: 'Văn hóa nghệ thuật và di sản', thumbnailUrl: 'https://tinyurl.com/vanhoanghethuat', targetThumbnailUrl: 'van-hoa-nghe-thuat-va-di-san' },
	{ title: 'Cảnh quan thiên nhiên', thumbnailUrl: 'https://tinyurl.com/ditichlichsu', targetThumbnailUrl: 'canh-quan-thien-nhien' },
] as IDestinationGalleryDataProps[];

const travelDestinations = [
	{ title: 'Hệ thống điểm đến', thumbnailUrl: 'https://tinyurl.com/destHCM', targetThumbnailUrl: 'ho-chi-minh' },
	{ title: 'Hệ thống khách sạn/Khu lưu trú và nghỉ dưỡng', thumbnailUrl: 'https://tinyurl.com/destHNoi', targetThumbnailUrl: 'ha-noi' },
	{ title: 'Hệ thống nhà hàng', thumbnailUrl: 'https://tinyurl.com/destDaNang', targetThumbnailUrl: 'da-nang' },
	{ title: 'Hệ thống quán bar', thumbnailUrl: 'https://tinyurl.com/destHoiAn', targetThumbnailUrl: 'hoi-an' },
	{ title: 'Cơ sở hạ tầng giao thông', thumbnailUrl: 'https://tinyurl.com/destHueH', targetThumbnailUrl: 'hue' },
	{ title: 'Ẩm thực', thumbnailUrl: 'https://tinyurl.com/destHaGiang', targetThumbnailUrl: 'ha-giang' },
] as IDestinationGalleryDataProps[];

const products = [
	{ title: 'Sản phẩm địa phương', thumbnailUrl: 'https://tinyurl.com/sanphamcomdiaphuong', targetThumbnailUrl: 'san-pham-dia-phuong' },
	{ title: 'Sản phẩm đặc trưng', thumbnailUrl: 'https://tinyurl.com/sanphamdactrung', targetThumbnailUrl: 'san-pham-dac-trung' },
	{ title: 'Sản phẩm chất lượng cao', thumbnailUrl: 'https://tinyurl.com/destDaNang', targetThumbnail: 'san-pham-chat-luong-cao' },
	{ title: 'Mức độ yêu thích sản phẩm của người tiêu dùng', thumbnailUrl: 'https://tinyurl.com/destHoiAn', targetThumbnailUrl: 'muc-do-yeu-thich' },
] as IDestinationGalleryDataProps[];

const events = [
	{ title: 'Quốc tế', thumbnailUrl: 'https://tinyurl.com/sukienvanhoa', targetThumbnailUrl: 'quoc-te' },
	{ title: 'Hàng năm', thumbnailUrl: 'https://tinyurl.com/sukienyearly', targetThumbnailUrl: 'hang-nam' },
] as IDestinationGalleryDataProps[];

const LocalDestinationDetail: React.FC = () => {
	return (
		<React.Fragment >
			<DestinationGallery galleyDatas={cultures} galleryTitle='Văn hóa - Di sản' columnInRow={3} />
			<DestinationGallery galleyDatas={travelDestinations} galleryTitle='Du lịch' columnInRow={3} />
			<DestinationGallery galleyDatas={products} galleryTitle='Sản phẩm' columnInRow={2} />
			<DestinationGallery galleyDatas={events} galleryTitle='Sự kiện văn hóa - du lịch' columnInRow={2} />
		</React.Fragment>
	);
};

export default LocalDestinationDetail;