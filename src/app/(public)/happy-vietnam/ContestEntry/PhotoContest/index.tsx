'use client';

import { Form, Input } from 'antd';
import UploadPhoto from './UploadPhoto';
import ContestEntryLayout from '@/layouts/ContestEntry';

const PhotoContestForm = () => {

	return (
		<ContestEntryLayout title={'Dự thi ảnh Happy Vietnam 2024'} imgLabel='Tên ảnh' locationLabel='Địa điểm chụp ảnh'>
			<Form.Item
				name="type"
				initialValue="IMAGE"
				hidden
			>
				<Input />
			</Form.Item>
			<Form.Item
				name="resources"
				label="Ảnh dự thi"
				valuePropName="fileList"
				required
			>
				<UploadPhoto></UploadPhoto>
			</Form.Item>
		</ContestEntryLayout>
	);
};

export default PhotoContestForm;
