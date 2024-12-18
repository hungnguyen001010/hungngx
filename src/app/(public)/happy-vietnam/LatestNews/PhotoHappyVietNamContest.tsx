'use client';

import { RightOutlined } from "@ant-design/icons";
import { Button, Col, Row, Typography, } from "antd";
import { Content } from "antd/es/layout/layout";

const { Text } = Typography;

// Section: Ảnh bộ Happy VietNam 2024
const PhotoHappyVietNamContest = () => {
	return (
		<Content className="h-auto">
			<Row gutter={[16, 16]} className=" bg-[#EFF6FF] h-full">
				<Col span={8} className="m-auto h-full flex flex-col items-center space-y-3">
					<Text className="text-xl">Bình chọn cuộc thi</Text>
					<Text className="text-3xl text-primary">Ảnh Happy VietNam 2024</Text>
					<Button type="primary" className="bg-primary">
						Tham gia thi bộ ảnh
						<RightOutlined className='w-5 h-5' />
					</Button>
				</Col>
				<Col span={16} className="h-full w-full">
					<Row className="w-full h-full" gutter={[16, 16]}>
						<Col span={8}>
							<img src="https://www.vietnam.vn/wp-content/uploads/2024/12/khai-mac-trien-lam-va-cong-bo-giai-thuong-cuoc-thi-anh-video-viet-nam-hanh-phuc-happy-vietnam-2024_675a4aa910283.jpg" className="h-full w-full object-cover"></img>
						</Col>
						<Col span={8}>
							<img src="https://www.vietnam.vn/wp-content/uploads/2024/12/khai-mac-trien-lam-va-cong-bo-giai-thuong-cuoc-thi-anh-video-viet-nam-hanh-phuc-happy-vietnam-2024_675a4ad64373e.jpg" className="h-full w-full object-cover"></img>
						</Col>
						<Col span={8}>
							<img src="https://www.vietnam.vn/wp-content/uploads/2024/12/khai-mac-trien-lam-va-cong-bo-giai-thuong-cuoc-thi-anh-video-viet-nam-hanh-phuc-happy-vietnam-2024_675a4ce0064c4.jpg" className="h-1/3 w-full object-cover"></img>
							<img src="https://www.vietnam.vn/wp-content/uploads/2024/12/khai-mac-trien-lam-va-cong-bo-giai-thuong-cuoc-thi-anh-video-viet-nam-hanh-phuc-happy-vietnam-2024_675a4e6a52eb5.jpg" className="h-3/4 w-full object-cover pt-1"></img>
						</Col>
					</Row>
				</Col>
			</Row>
		</Content>
	);
};

export default PhotoHappyVietNamContest;	