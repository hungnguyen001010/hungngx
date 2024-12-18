'use client';

import { RightOutlined } from "@ant-design/icons";
import { Button, Col, Row, Typography, } from "antd";
import { Content } from "antd/es/layout/layout";
import VideoCard, { IVideoCardProps } from "@/components/VideoGallery/VideoCard";

const { Text } = Typography;

const videos = [
	{
		url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
		thumbnail: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg', // Add a thumbnail for the video
		title: 'Hà nội mùa vắng  những cơn mưa',
		description: 'Description for video 1',
	},
	// Add more video objects as needed
];



// Section: Ảnh bộ Happy VietNam 2024
const VideoHappyVietNamContest = () => {
	const featuredVideoCard = {
		videos: [videos[0]],
		colSpan: 24,
		galleryStyle: '',
		cardStyle: '',
	} as IVideoCardProps;

	return (
		<Content className="h-auto">
			<Row gutter={[16, 16]} className=" bg-[#EFF6FF] h-full">
				<Col span={8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
					<Text className="text-xl">Bình chọn cuộc thi</Text>
					<Text className="text-3xl text-primary">Video 2024</Text>
					<Button type="primary" className="bg-primary">
						Tham gia video
						<RightOutlined className='w-5 h-5' />
					</Button>
				</Col>
				<Col span={16} className="h-full w-full">
					<Row className="w-full h-full" gutter={[16, 16]}>
						<Col span={8}>
							<VideoCard {...featuredVideoCard} />
						</Col>
						<Col span={8}>
							<VideoCard {...featuredVideoCard} />
						</Col>
						<Col span={8}>
							<VideoCard {...featuredVideoCard} />
						</Col>
					</Row>
				</Col>
			</Row>
		</Content>
	);
};

export default VideoHappyVietNamContest;	