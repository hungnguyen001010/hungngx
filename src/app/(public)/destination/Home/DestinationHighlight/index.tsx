"use client";

import DestinationGallery, { IDestinationGalleryDataProps, IDestinationGalleryProps } from '../../Components/DestinationGallery';

const destinations = [
	{ title: 'Hồ Chí Minh', thumbnailUrl: 'https://tinyurl.com/destHCM', targetThumbnailUrl: 'ho-chi-minh' },
	{ title: 'Hà Nội', thumbnailUrl: 'https://tinyurl.com/destHNoi', targetThumbnailUrl: 'ha-noi' },
	{ title: 'Đà Nẵng', thumbnailUrl: 'https://tinyurl.com/destDaNang', targetThumbnailUrl: 'da-nang' },
	{ title: 'Hội An', thumbnailUrl: 'https://tinyurl.com/destHoiAn', targetThumbnailUrl: 'hoi-an' },
	{ title: 'Huế', thumbnailUrl: 'https://tinyurl.com/destHueH', targetThumbnailUrl: 'hue' },
	{ title: 'Hà Giang', thumbnailUrl: 'https://tinyurl.com/destHaGiang', targetThumbnailUrl: 'ha-giang' },
	{ title: 'Đà Lạt', thumbnailUrl: 'https://tinyurl.com/destDalat', targetThumbnailUrl: 'da-lat' },
	{ title: 'Nha Trang', thumbnailUrl: 'https://tinyurl.com/destNhaTrang', targetThumbnailUrl: 'nha-trang' },
	{ title: 'Phú Quốc', thumbnailUrl: 'https://tinyurl.com/destPhuQuoc', targetThumbnailUrl: 'phu-quoc' },
	{ title: 'Bình Thuận', thumbnailUrl: 'https://tinyurl.com/destBinhThuan', targetThumbnailUrl: 'binh-thuan' },
] as IDestinationGalleryDataProps[];

const DestinationHighlight = () => (
	<DestinationGallery galleyDatas={destinations} galleryTitle='Destination Highlight' columnInRow={5} />
);

export default DestinationHighlight;