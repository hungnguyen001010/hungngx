import React from 'react';
import { Form, Input, Button, Upload, Select, Row, Typography, Col, message } from 'antd';
import { Content } from 'antd/es/layout/layout';
import { postContestEntryClient } from '@/modules/hpvn/post-contest-entry-client';

const { TextArea } = Input;
const { Option } = Select;

interface ContestEntryLayoutProps {
	title: string;
	imgLabel?: string;
	locationLabel?: string;
	children: React.ReactNode;
}


const ContestEntryLayout: React.FC<ContestEntryLayoutProps> = ({ title, imgLabel, locationLabel, children }) => {
	const [form] = Form.useForm();

	const onFinish = async (values: any) => {
		try {
			console.log('values', values);
			// Gửi dữ liệu lên server
			const response = await postContestEntryClient(
				{
					title: values.title,
					type: values.type,
					content: values.introduction,
					data: {
						resourceIds: values.resources ? values.resources.map(e => e.resourceId) : null
					},
					location: values.location,
					orgType: values.unit,
				}
			)

			// Kiểm tra nếu phản hồi lỗi
			if (!response) {
				throw new Error('Có lỗi xảy ra!');
			}

			message.success('Gửi thành công!');
			form.resetFields();

		} catch (error) {
			// Hiển thị thông báo lỗi
			message.error(error.message || 'Có lỗi xảy ra trong quá trình gửi!');
			console.error('Error:', error);
		}

	};

	const onFinishFailed = (errorInfo: any) => {
		console.log('Failed:', errorInfo);
	};

	return (
		<Content className="p-4 w-[70%] m-auto">
			<Typography.Title level={2} style={{ color: '#142A6C', textAlign: 'center' }}>{title}</Typography.Title>
			<Form
				name="photo_contest"
				layout="vertical"
				form={form}
				onFinish={onFinish}
				onFinishFailed={onFinishFailed}
			>
				{children}
				<Form.Item
					name="photoName"
					label={imgLabel || 'Tên ảnh'}
					rules={[{ required: true, message: 'Vui lòng nhập tên ảnh!' }]}
				>
					<Input />
				</Form.Item>

				<Form.Item
					name="introduction"
					label="Lời giới thiệu"
					rules={[{ required: true, message: 'Vui lòng nhập lời giới thiệu!' }]}
					extra={<Typography.Text className="text-[#6B7280]">Viết vài lời giới thiệu về tác phẩm này</Typography.Text>}
				>
					<TextArea rows={4} />
				</Form.Item>

				<Row gutter={[16, 16]} className='mb-4'>
					<Col span={12}>
						<Form.Item
							name="unit"
							label="Đơn vị"
							rules={[{ required: true, message: 'Vui lòng chọn đơn vị!' }]}
						>
							<Select placeholder="Chọn đơn vị">
								<Option value="individual">Cá nhân</Option>
								<Option value="organization">Tổ chức</Option>
							</Select>
						</Form.Item>
					</Col>

					<Col span={12}>
						<Form.Item
							name="location"
							label={locationLabel || 'Địa điểm chụp'}
							rules={[{ required: true, message: 'Vui lòng chọn địa điểm chụp!' }]}
						>
							<Select placeholder="Chọn">
								<Option value="hanoi">Hà Nội</Option>
								<Option value="hochiminh">TP. Hồ Chí Minh</Option>
								<Option value="danang">Đà Nẵng</Option>
								{/* Add more options as needed */}
							</Select>
						</Form.Item>
					</Col>
				</Row>

				<Form.Item className="text-right">
					<Button type="primary" htmlType="submit" className='text-white bg-primary'>
						Gửi
					</Button>
				</Form.Item>
			</Form>
		</Content>
	);
};

export default ContestEntryLayout;
