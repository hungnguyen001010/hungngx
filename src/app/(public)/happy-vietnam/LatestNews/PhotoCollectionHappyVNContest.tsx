'use client';

import { RightOutlined } from "@ant-design/icons";
import { Button, Col, Row, Typography, } from "antd";
import { Content } from "antd/es/layout/layout";

const { Text } = Typography;

// Section: Ảnh bộ Happy VietNam 2024
const PhotoCollectionHappyVNContest = () => {
	return (
		<Content>
			<Row gutter={[16, 16]} className=" bg-[#EFF6FF]">
				<Col span={8} className="m-auto h-full w-full flex flex-col items-center space-y-3">
					<Text className="text-xl">Bình chọn cuộc thi</Text>
					<Text className="text-3xl text-primary">Ảnh bộ</Text>
					<Text className="text-3xl text-primary">Happy VietNam 2024</Text>
					<Button type="primary" className="bg-primary">
						Tham gia thi bộ ảnh
						<RightOutlined className='w-5 h-5' />
					</Button>
				</Col>
				<Col span={16}>
					<img src="https://imgchinhsachcuocsong.vnanet.vn/MediaUpload/Org/2024/12/12/083526-hpvn2024-2.jpg"></img>
				</Col>
			</Row>
		</Content>
	);
};

export default PhotoCollectionHappyVNContest;	