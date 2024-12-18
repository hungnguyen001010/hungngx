'use client';

import React from 'react';
import { Layout, Typography, Row, Col, Card, Button } from 'antd';
import { Link } from 'react-router-dom';
import { RightOutlined } from '@ant-design/icons';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;
const { Meta } = Card;

const articles = [
	{
		title: 'Tác phẩm xuất sắc tháng 8 cuộc thi "Việt Nam hạnh phúc - Happy Vietnam 2024"',
		description: 'Được vinh danh là tác phẩm xuất sắc tháng 8 cuộc thi "Việt Nam hạnh phúc - Happy Vietnam 2024" do Bộ Thông tin và Truyền thông tổ chức.',
		thumbUrl: 'https://imgchinhsachcuocsong.vnanet.vn/MediaUpload/Org/2024/12/11/214518-le-trao-giai-cuoc-thi-anh-va-video-viet-nam-hanh-phuc-happy-vietnam-nam-2024.jpg', // Replace with actual image URL
	},
	{
		title: 'Thông báo nộp tác phẩm trực tiếp tham gia Cuộc thi: "Việt Nam hạnh phúc - Happy Vietnam 2024"',
		description: 'Các tác phẩm dự thi "Việt Nam hạnh phúc - Happy Vietnam 2024" có thể nộp trực tiếp tại các địa điểm từ ngày 20/10/2023 đến 15/10/2024.',
		thumbUrl: 'https://imgchinhsachcuocsong.vnanet.vn/MediaUpload/Org/2024/12/12/075905-le-trao-giai-cuoc-thi-anh-va-video-viet-nam-hanh-phuc-happy-vietnam-nam-2024.jpg', // Replace with actual image URL
	},
	{
		title: 'Tác phẩm xuất sắc tháng 9 cuộc thi "Việt Nam hạnh phúc - HAPPY VIETNAM 2024"',
		description: 'Được vinh danh là tác phẩm xuất sắc tháng 9 cuộc thi "Việt Nam hạnh phúc - Happy Vietnam 2024" do Bộ Thông tin và Truyền thông tổ chức.',
		thumbUrl: 'https://imgchinhsachcuocsong.vnanet.vn/MediaUpload/Org/2024/12/12/083253-hpvn2024-1.jpg', // Replace with actual image URL
	},
];

const HappyVietNamNews = () => {
	return (
		<Layout>
			<Header className='bg-[#EFF6FF] px-4 py-0'>
				<Title level={2}>Happy Vietnam news</Title>
				<div className='flex justify-between'>
					<Paragraph className='flex'>Thời hạn nộp tác phẩm: 15/10/2024</Paragraph>
					<Button className='text-primary bg-[#EFF6FF] flex border-none'>Xem thêm
						<RightOutlined className='w-5 h-5' />
					</Button>
				</div>
			</Header>
			<Content className='p-4 mt-1'>
				<Row gutter={[16, 16]}>
					{articles.map((article, index) => (
						<Col span={8} key={index}>
							<Card
								hoverable
								cover={<img alt={article.title} src={article.thumbUrl} />}
							>
								<Meta title={article.title} description={article.description} />
							</Card>
						</Col>
					))}
				</Row>
			</Content>
		</Layout>
	);
};

export default HappyVietNamNews;
