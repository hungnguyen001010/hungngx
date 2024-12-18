'use client';

import { Form } from 'antd';
import UploadPhoto from './UploadPhoto';
import ContestEntryLayout from '@/layouts/ContestEntry';

const PhotoContestForm = () => {

	return (
		<ContestEntryLayout title={'Dự thi ảnh Happy Vietnam 2024'} imgLabel='Tên ảnh' locationLabel='Địa điểm chụp ảnh'>
			<Form.Item
				name="photo"
				label="Ảnh dự thi"
				valuePropName="fileList"
				getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
			>
				<UploadPhoto></UploadPhoto>
			</Form.Item>
		</ContestEntryLayout>
	);
};

export default PhotoContestForm;
